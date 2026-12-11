"""Monta o custo em árvore: insumo de compra -> preparo (com rendimento) -> prato.

O custo é sempre recalculado do zero a partir do preço de compra. Nada é lido
da planilha de fichas aqui: esta é a fonte independente da reconciliação.
"""

from __future__ import annotations

from dataclasses import dataclass, field

from .model import Base, Item
from .units import BASE, exigir_mesma_dimensao, para_base

SEM_COTACAO = "sem cotação"
CUSTO_ZERADO = "custo zerado no cadastro"


@dataclass(frozen=True)
class Furo:
    insumo_id: str
    insumo: str
    motivo: str  # SEM_COTACAO | CUSTO_ZERADO


@dataclass
class No:
    id: str
    nome: str
    tipo: str                 # insumo | preparo | prato
    quantidade: float         # na unidade-base
    unidade: str              # g | ml | un
    custo_unitario: float     # R$ por unidade-base
    custo: float              # R$ desta linha
    filhos: list["No"] = field(default_factory=list)
    furos: set[Furo] = field(default_factory=set)


class CicloDePreparo(ValueError):
    """Um preparo que depende de si mesmo (direta ou indiretamente)."""


def _furo_do_insumo(base: Base, iid: str) -> Furo | None:
    ins = base.insumos[iid]
    if ins.custo_base is None:
        return Furo(iid, ins.nome, SEM_COTACAO)
    if ins.custo_base == 0:
        return Furo(iid, ins.nome, CUSTO_ZERADO)
    return None


def custo_preparo(base: Base, pid: str, _pilha: tuple[str, ...] = ()) -> tuple[float, set[Furo], list[No]]:
    """Custo por unidade-base do preparo, furos herdados e a árvore de um lote."""
    if pid in _pilha:
        caminho = " -> ".join(base.nome(p) for p in (*_pilha, pid))
        raise CicloDePreparo(f"preparo depende de si mesmo: {caminho}")
    prep = base.preparos[pid]
    if prep.rendimento_base <= 0:
        raise ValueError(f"{prep.nome}: rendimento precisa ser maior que zero")
    filhos = [_no_do_item(base, it, (*_pilha, pid), prep.nome) for it in prep.itens]
    total = sum(f.custo for f in filhos)
    furos: set[Furo] = set().union(*(f.furos for f in filhos)) if filhos else set()
    return total / prep.rendimento_base, furos, filhos


def _no_do_item(base: Base, item: Item, pilha: tuple[str, ...], dono: str) -> No:
    qtd, dim = para_base(item.quantidade, item.unidade)
    cid = item.componente
    if cid in base.insumos:
        ins = base.insumos[cid]
        exigir_mesma_dimensao(dim, ins.dimensao, f"{dono} / {ins.nome}")
        furo = _furo_do_insumo(base, cid)
        unit = ins.custo_base or 0.0
        return No(cid, ins.nome, "insumo", qtd, BASE[dim], unit, unit * qtd,
                  furos={furo} if furo else set())
    if cid in base.preparos:
        prep = base.preparos[cid]
        exigir_mesma_dimensao(dim, prep.dimensao, f"{dono} / {prep.nome}")
        unit, furos, filhos_lote = custo_preparo(base, cid, pilha)
        # Os filhos mostram a parte do lote que esta linha consome.
        fracao = qtd / prep.rendimento_base
        filhos = [_escalar(f, fracao) for f in filhos_lote]
        return No(cid, prep.nome, "preparo", qtd, BASE[dim], unit, unit * qtd, filhos, set(furos))
    raise ValueError(f"{dono}: componente inexistente {cid!r}")


def _escalar(no: No, fracao: float) -> No:
    return No(no.id, no.nome, no.tipo, no.quantidade * fracao, no.unidade, no.custo_unitario,
              no.custo * fracao, [_escalar(f, fracao) for f in no.filhos], set(no.furos))


def arvore_prato(base: Base, prato_id: str) -> No:
    """Árvore de custo de uma porção do prato (exige ficha)."""
    nome = base.nome(prato_id)
    itens = base.fichas[prato_id]
    filhos = [_no_do_item(base, it, (), nome) for it in itens]
    furos: set[Furo] = set().union(*(f.furos for f in filhos)) if filhos else set()
    total = sum(f.custo for f in filhos)
    return No(prato_id, nome, "prato", 1, "porção", total, total, filhos, furos)


def preparos_na_arvore(no: No) -> set[str]:
    achados = set()
    for f in no.filhos:
        if f.tipo == "preparo":
            achados.add(f.id)
        achados |= preparos_na_arvore(f)
    return achados
