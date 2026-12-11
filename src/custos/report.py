"""Relatório de reconciliação em texto."""

from __future__ import annotations

from .arvore import No
from .camadas import BATE, DIVERGE, FURO, SEM_FICHA, Relatorio
from .contraprova import Caso
from .pendencias import Pendencia

_ROTULO = {BATE: "bate", DIVERGE: "DIVERGE", FURO: "FURO", SEM_FICHA: "SEM FICHA"}


def brl(v: float | None) -> str:
    if v is None:
        return "-"
    s = f"{abs(v):,.2f}".replace(",", "X").replace(".", ",").replace("X", ".")
    return ("-" if v < -0.004 else "") + "R$ " + s


def pct(v: float | None) -> str:
    return "-" if v is None else f"{v:.1f}%".replace(".", ",")


def montar_relatorio(rel: Relatorio, pendencias: list[Pendencia], restaurante: str) -> str:
    total = len(rel.pratos)
    linhas = [
        f"Reconciliação de custos do cardápio  |  {restaurante}",
        "",
        f"Cardápio ao centavo: {rel.ao_centavo}/{total} pratos à venda",
        "",
        "Camadas de verificação:",
    ]
    for c in rel.camadas:
        marca = "ok " if c.passou else "!! "
        linhas.append(f"  {marca}{c.numero}. {c.nome:<17} {c.ok:>2}/{c.total:<2}  {c.pergunta}")

    linhas += ["", "Pratos à venda:",
               f"  {'prato':<32}{'registrado':>12}{'recalculado':>13}{'dif.':>10}{'CMV':>8}  status"]
    for p in rel.pratos:
        dif = "" if p.diferenca is None else brl(p.diferenca)
        linhas.append(f"  {p.nome:<32}{brl(p.registrado):>12}{brl(p.recalculado):>13}{dif:>10}"
                      f"{pct(p.cmv(p.recalculado)):>8}  {_ROTULO[p.status]}")
        if p.causa:
            linhas.append(f"  {'':<32}  -> {p.causa}")

    divergentes = [r for r in rel.preparos if r.status == DIVERGE]
    if divergentes:
        linhas += ["", "Preparos que divergem (camada 3):"]
        for r in divergentes:
            linhas.append(f"  {r.nome:<30} registrado {brl(r.registrado)}/{r.unidade_ref}"
                          f"  recalculado {brl(r.recalculado)}/{r.unidade_ref}  ({r.origem})")

    if rel.drift:
        linhas += ["", "Caça-drift (custo digitado em vez de calculado):"]
        for d in rel.drift:
            linhas.append(f"  {d.nome:<30} {d.tipo:<8} {d.situacao}")

    if rel.furos:
        linhas += ["", "Furos (não é erro de conta: é custo que ainda não existe):"]
        for f in rel.furos:
            linhas.append(f"  {f.insumo:<20} {f.motivo:<26} usado em {', '.join(f.pratos)}")

    linhas += ["", f"Lista única de pendências ({len(pendencias)}):"]
    for i, p in enumerate(pendencias, 1):
        linhas.append(f"  {i}. [{p.prioridade}] {p.quem}: {p.item}: {p.o_que_precisa}")
        linhas.append(f"       {p.por_que_importa}")
    linhas += ["", "Nada foi corrigido automaticamente: cada pendência se resolve na fonte."]
    return "\n".join(linhas)


def montar_contraprova(casos: list[Caso]) -> str:
    linhas = ["Contraprova (a checagem tem que conseguir falhar):"]
    for c in casos:
        linhas.append(f"  {'ok ' if c.ok else 'XX '} esperado {c.esperado:<8} obtido {c.obtido:<8} {c.descricao}")
    if all(c.ok for c in casos):
        linhas.append("  -> a checagem pega o erro fabricado e deixa passar o caso limpo. Pode confiar no relatório.")
    else:
        linhas.append("  -> ATENÇÃO: a checagem não se comportou como esperado. Não use o relatório.")
    return "\n".join(linhas)


def montar_arvore(no: No, nivel: int = 0) -> str:
    pref = "  " * nivel
    if no.tipo == "prato":
        cab = f"{no.nome}: {brl(no.custo)} por porção"
    else:
        qtd = f"{no.quantidade:.0f}" if no.quantidade >= 10 else f"{no.quantidade:.1f}".replace(".", ",")
        furo = "  [FURO]" if (no.tipo == "insumo" and no.furos) else ""
        cab = f"{pref}{'+ ' if no.tipo == 'preparo' else '- '}{no.nome} {qtd} {no.unidade}: {brl(no.custo)}{furo}"
    filhos = [montar_arvore(f, nivel + 1) for f in no.filhos]
    return "\n".join([cab, *filhos])
