"""Contraprova: toda checagem precisa conseguir falhar.

Um verificador que sempre responde "0 diferenças" não prova nada. Aqui a gente
roda casos que TÊM que passar e casos fabricados que TÊM que falhar, numa
cópia da base (os dados originais nunca são tocados). Se o caso fabricado
passar, a checagem está cega e o relatório não pode ser usado.
"""

from __future__ import annotations

import copy
from dataclasses import dataclass

from .camadas import BATE, DIVERGE, FURO, TOLERANCIA, reconciliar
from .model import Base


@dataclass
class Caso:
    descricao: str
    esperado: str
    obtido: str

    @property
    def ok(self) -> bool:
        return self.esperado == self.obtido


def _status(base: Base, prato_id: str) -> str:
    return reconciliar(base).prato(prato_id).status


def rodar_contraprova(base: Base) -> list[Caso]:
    rel = reconciliar(base)
    limpo = next((p for p in rel.pratos if p.status == BATE), None)
    if limpo is None:
        raise ValueError("contraprova precisa de ao menos um prato que bate ao centavo")
    casos = [Caso(f"{limpo.nome} como está", BATE, _status(base, limpo.id))]

    # 1. registrado mexido além da tolerância (lado da planilha)
    b = copy.deepcopy(base)
    b.registros[("prato", limpo.id)].valor += TOLERANCIA * 2
    casos.append(Caso(f"{limpo.nome} com R$ 0,02 a mais no registrado", DIVERGE, _status(b, limpo.id)))

    # 2. registrado mexido dentro da tolerância: arredondamento não pode virar alarme
    b = copy.deepcopy(base)
    b.registros[("prato", limpo.id)].valor += TOLERANCIA / 2
    casos.append(Caso(f"{limpo.nome} com meio centavo a mais", BATE, _status(b, limpo.id)))

    # 3. preço de compra muda (lado do recálculo): a mudança tem que subir pela árvore
    b = copy.deepcopy(base)
    linha_mais_cara = max(limpo.arvore.filhos, key=lambda n: n.custo)
    folha = _folha_mais_cara(linha_mais_cara)
    b.insumos[folha].preco_embalagem *= 1.10
    casos.append(Caso(f"{limpo.nome} com {base.insumos[folha].nome} 10% mais caro", DIVERGE,
                      _status(b, limpo.id)))

    # 4. insumo perde a cotação: tem que aparecer como furo, não como "bate"
    b = copy.deepcopy(base)
    b.insumos[folha].preco_embalagem = None
    b.registros[("prato", limpo.id)].valor = reconciliar(b).prato(limpo.id).recalculado
    casos.append(Caso(f"{limpo.nome} com {base.insumos[folha].nome} sem cotação "
                      "(e registrado ajustado para bater)", FURO, _status(b, limpo.id)))
    return casos


def _folha_mais_cara(no) -> str:
    while no.filhos:
        no = max(no.filhos, key=lambda n: n.custo)
    return no.id
