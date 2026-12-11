"""Leitura dos CSVs para o modelo. Erros de cadastro viram exceção explícita."""

from __future__ import annotations

import csv
import os

from .model import Base, Insumo, Item, PratoCardapio, Preparo, Registro
from .units import para_base


def _ler(caminho: str) -> list[dict[str, str]]:
    if not os.path.exists(caminho):
        raise FileNotFoundError(f"Arquivo não encontrado: {caminho}")
    with open(caminho, newline="", encoding="utf-8") as f:
        return [{k: (v or "").strip() for k, v in linha.items()} for linha in csv.DictReader(f)]


def _num(texto: str) -> float:
    return float(texto.replace(",", "."))


def carregar_base(pasta: str) -> Base:
    insumos: dict[str, Insumo] = {}
    for l in _ler(os.path.join(pasta, "insumos.csv")):
        emb, dim = para_base(_num(l["embalagem_qtd"]), l["embalagem_unidade"])
        preco = None if l["preco_embalagem"] == "" else _num(l["preco_embalagem"])
        insumos[l["id"]] = Insumo(l["id"], l["insumo"], emb, dim, preco, l.get("data_cotacao", ""))

    preparos: dict[str, Preparo] = {}
    for l in _ler(os.path.join(pasta, "preparos.csv")):
        rend, dim = para_base(_num(l["rendimento_qtd"]), l["rendimento_unidade"])
        preparos[l["id"]] = Preparo(l["id"], l["preparo"], rend, dim)
    for l in _ler(os.path.join(pasta, "preparo_itens.csv")):
        if l["preparo_id"] not in preparos:
            raise ValueError(f"item aponta para preparo inexistente: {l['preparo_id']}")
        preparos[l["preparo_id"]].itens.append(
            Item(l["componente"], _num(l["quantidade"]), l["unidade"])
        )

    fichas: dict[str, list[Item]] = {}
    for l in _ler(os.path.join(pasta, "fichas.csv")):
        fichas.setdefault(l["prato_id"], []).append(
            Item(l["componente"], _num(l["quantidade"]), l["unidade"])
        )

    cardapio: dict[str, PratoCardapio] = {}
    for l in _ler(os.path.join(pasta, "cardapio.csv")):
        cardapio[l["prato_id"]] = PratoCardapio(
            l["prato_id"], l["prato"], l["categoria"], _num(l["preco_venda"]), l["status"]
        )

    registros: dict[tuple[str, str], Registro] = {}
    for l in _ler(os.path.join(pasta, "custos_registrados.csv")):
        r = Registro(l["tipo"], l["id"], _num(l["custo_registrado"]), l["origem"])
        registros[(r.tipo, r.id)] = r

    return Base(insumos, preparos, fichas, cardapio, registros)
