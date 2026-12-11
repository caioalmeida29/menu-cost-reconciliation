"""Exporta o resultado para o painel estático (app/data.js).

O painel não recalcula nada: ele mostra exatamente o que o motor Python
produziu, nos dois cenários (base como está e base com um erro fabricado).
"""

from __future__ import annotations

import copy
import json

from .arvore import No
from .camadas import Relatorio, TOLERANCIA, reconciliar
from .contraprova import Caso
from .model import Base
from .pendencias import montar_pendencias


def _no(n: No) -> dict:
    return {
        "nome": n.nome, "tipo": n.tipo, "qtd": round(n.quantidade, 3), "un": n.unidade,
        "custo": round(n.custo, 4), "furo": n.tipo == "insumo" and bool(n.furos),
        "filhos": [_no(f) for f in n.filhos],
    }


def _cenario(rel: Relatorio) -> dict:
    return {
        "aoCentavo": rel.ao_centavo,
        "total": len(rel.pratos),
        "camadas": [{"numero": c.numero, "nome": c.nome, "pergunta": c.pergunta,
                     "ok": c.ok, "total": c.total} for c in rel.camadas],
        "pratos": [{
            "id": p.id, "nome": p.nome, "categoria": p.categoria, "preco": p.preco_venda,
            "status": p.status, "registrado": p.registrado, "recalculado": p.recalculado,
            "origem": p.origem, "causa": p.causa,
            "preparosDivergentes": p.preparos_divergentes,
            "furos": [{"insumo": f.insumo, "motivo": f.motivo} for f in p.furos],
            "arvore": _no(p.arvore) if p.arvore else None,
        } for p in rel.pratos],
        "preparos": [{"id": r.id, "nome": r.nome, "un": r.unidade_ref, "registrado": r.registrado,
                      "recalculado": r.recalculado, "origem": r.origem, "status": r.status}
                     for r in rel.preparos],
        "drift": [{"nome": d.nome, "tipo": d.tipo, "situacao": d.situacao} for d in rel.drift],
        "furos": [{"insumo": f.insumo, "motivo": f.motivo, "pratos": f.pratos} for f in rel.furos],
        "pendencias": [{"quem": p.quem, "item": p.item, "precisa": p.o_que_precisa,
                        "porque": p.por_que_importa, "prioridade": p.prioridade,
                        "terceiro": p.de_terceiro} for p in montar_pendencias(rel)],
    }


def base_com_erro_fabricado(base: Base) -> tuple[Base, str]:
    """Cópia da base com um erro plantado num prato que bate: +R$ 0,02 no registrado."""
    rel = reconciliar(base)
    alvo = next(p for p in rel.pratos if p.status == "bate")
    b = copy.deepcopy(base)
    b.registros[("prato", alvo.id)].valor += TOLERANCIA * 2
    return b, alvo.nome


def exportar_js(base: Base, casos: list[Caso], restaurante: str, caminho: str) -> None:
    b_erro, alvo = base_com_erro_fabricado(base)
    dados = {
        "restaurante": restaurante,
        "tolerancia": TOLERANCIA,
        "cenarios": {
            "atual": _cenario(reconciliar(base)),
            "erroFabricado": _cenario(reconciliar(b_erro)),
        },
        "erroFabricadoEm": alvo,
        "contraprova": [{"descricao": c.descricao, "esperado": c.esperado,
                         "obtido": c.obtido, "ok": c.ok} for c in casos],
    }
    texto = ("// Gerado por: python -m custos --exportar-app app/data.js\n"
             "// Dados 100% fictícios. Não edite à mão: rode o comando de novo.\n"
             "const DADOS = " + json.dumps(dados, ensure_ascii=False, indent=1) + ";\n")
    with open(caminho, "w", encoding="utf-8", newline="\n") as f:
        f.write(texto)
