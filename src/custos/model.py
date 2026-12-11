"""Modelo de dados: insumos, preparos, fichas, cardápio e custos registrados."""

from __future__ import annotations

from dataclasses import dataclass, field


@dataclass
class Insumo:
    id: str
    nome: str
    embalagem_base: float          # tamanho da embalagem na unidade-base
    dimensao: str                  # massa | volume | unidade
    preco_embalagem: float | None  # None = sem cotação
    data_cotacao: str = ""

    @property
    def custo_base(self) -> float | None:
        """Custo por g, ml ou un. None quando não há cotação."""
        if self.preco_embalagem is None or self.embalagem_base <= 0:
            return None
        return self.preco_embalagem / self.embalagem_base


@dataclass
class Item:
    componente: str  # id de insumo (I..) ou de preparo (P..)
    quantidade: float
    unidade: str


@dataclass
class Preparo:
    id: str
    nome: str
    rendimento_base: float
    dimensao: str
    itens: list[Item] = field(default_factory=list)


@dataclass
class PratoCardapio:
    id: str
    nome: str
    categoria: str
    preco_venda: float
    status: str  # a_venda | fora_de_venda

    @property
    def a_venda(self) -> bool:
        return self.status == "a_venda"


@dataclass
class Registro:
    """Custo como está escrito na planilha de fichas (a fonte que se quer conferir)."""
    tipo: str        # prato | preparo
    id: str
    valor: float     # prato: R$ por porção; preparo: R$ por kg ou L
    origem: str      # formula | digitado


@dataclass
class Base:
    insumos: dict[str, Insumo]
    preparos: dict[str, Preparo]
    fichas: dict[str, list[Item]]
    cardapio: dict[str, PratoCardapio]
    registros: dict[tuple[str, str], Registro]

    def nome(self, id_: str) -> str:
        if id_ in self.insumos:
            return self.insumos[id_].nome
        if id_ in self.preparos:
            return self.preparos[id_].nome
        if id_ in self.cardapio:
            return self.cardapio[id_].nome
        return id_
