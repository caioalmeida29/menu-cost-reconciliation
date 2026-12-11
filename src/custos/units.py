"""Conversão de quantidades para a unidade-base da dimensão (g, ml ou un)."""

from __future__ import annotations

# unidade -> (dimensão, fator para a unidade-base)
_UNIDADES = {
    "g": ("massa", 1.0),
    "kg": ("massa", 1000.0),
    "ml": ("volume", 1.0),
    "l": ("volume", 1000.0),
    "un": ("unidade", 1.0),
}

BASE = {"massa": "g", "volume": "ml", "unidade": "un"}


class UnidadeInvalida(ValueError):
    """Unidade desconhecida ou incompatível com a do insumo/preparo."""


def para_base(quantidade: float, unidade: str) -> tuple[float, str]:
    """Retorna (quantidade na unidade-base, dimensão)."""
    u = (unidade or "").strip().lower()
    if u not in _UNIDADES:
        raise UnidadeInvalida(f"unidade desconhecida: {unidade!r}")
    dimensao, fator = _UNIDADES[u]
    return quantidade * fator, dimensao


def exigir_mesma_dimensao(dim_uso: str, dim_origem: str, contexto: str) -> None:
    """Uso em gramas de algo comprado por unidade (ou vice-versa) não tem conversão segura."""
    if dim_uso != dim_origem:
        raise UnidadeInvalida(
            f"{contexto}: usado em {BASE[dim_uso]}, mas o custo está em {BASE[dim_origem]}"
        )
