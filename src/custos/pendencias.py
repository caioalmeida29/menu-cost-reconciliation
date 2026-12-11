"""Lista única de pendências.

Tudo o que impede um prato de ficar "ao centavo" vira uma linha só, com quem
destrava, o que precisa e por que importa. Nada de pergunta avulsa: um insumo
sem cotação usado em três pratos é UMA pendência, não três.

O motor não corrige nada sozinho. Ele aponta a causa; o conserto é feito na
fonte (cadastro, ficha ou fórmula), nunca digitando o número certo por cima.
"""

from __future__ import annotations

from dataclasses import dataclass

from .arvore import SEM_COTACAO
from .camadas import DIVERGE, SEM_FICHA, Relatorio

SUPRIMENTOS = "Suprimentos"
COZINHA = "Cozinha"
CUSTOS = "Custos (nós)"

_ORDEM_PRIORIDADE = {"alta": 0, "média": 1, "baixa": 2}


@dataclass
class Pendencia:
    quem: str
    item: str
    o_que_precisa: str
    por_que_importa: str
    prioridade: str  # alta | média | baixa

    @property
    def de_terceiro(self) -> bool:
        return self.quem != CUSTOS


def _brl(v: float) -> str:
    s = f"{abs(v):,.2f}".replace(",", "X").replace(".", ",").replace("X", ".")
    return ("-" if v < 0 else "") + "R$ " + s


def _n_pratos(n: int) -> str:
    return f"{n} prato" if n == 1 else f"{n} pratos"


def _lista(nomes: list[str]) -> str:
    return ", ".join(nomes)


def montar_pendencias(rel: Relatorio) -> list[Pendencia]:
    saida: dict[tuple[str, str], Pendencia] = {}

    def add(p: Pendencia) -> None:
        saida.setdefault((p.quem, p.item), p)

    for f in rel.furos:
        n = len(f.pratos)
        precisa = ("cotar e cadastrar o preço de compra" if f.motivo == SEM_COTACAO
                   else "corrigir o custo zerado no cadastro")
        add(Pendencia(SUPRIMENTOS, f.insumo, precisa,
                      f"{_n_pratos(n)} à venda com custo subestimado: {_lista(f.pratos)}", "alta"))

    for p in rel.pratos:
        if p.status == SEM_FICHA:
            add(Pendencia(COZINHA, p.nome, "ficha técnica com gramaturas",
                          "prato à venda sem custo conhecido (CMV desconhecido)", "alta"))

    # divergência que nasce num preparo: uma pendência por preparo, com o impacto somado
    por_preparo: dict[str, list] = {}
    for p in rel.pratos:
        if p.status != DIVERGE:
            continue
        if p.preparos_divergentes:
            for pid in p.preparos_divergentes:
                por_preparo.setdefault(pid, []).append(p)
        else:
            add(Pendencia(CUSTOS, p.nome, "revisar as linhas da ficha (preparos conferem)",
                          f"custo registrado difere em {_brl(p.diferenca)} por porção", "alta"))

    preparos = {r.id: r for r in rel.preparos}
    for pid, pratos in por_preparo.items():
        r = preparos[pid]
        acao = ("trocar o valor digitado pelo cálculo a partir do preço de compra"
                if r.origem == "digitado" else "rever a fórmula do preparo")
        impactos = "; ".join(f"{p.nome} {_brl(p.diferenca)}/porção" for p in pratos)
        add(Pendencia(CUSTOS, r.nome, acao, f"causa raiz de {_n_pratos(len(pratos))}: {impactos}", "alta"))

    for d in rel.drift:
        if d.situacao == "risco":
            add(Pendencia(CUSTOS, d.nome, "amarrar ao cálculo vivo",
                          "bate hoje, mas é número digitado: descola no próximo reajuste", "baixa"))

    return sorted(saida.values(), key=lambda p: (_ORDEM_PRIORIDADE[p.prioridade], not p.de_terceiro, p.quem, p.item))
