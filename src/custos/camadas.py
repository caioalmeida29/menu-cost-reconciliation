"""As camadas de verificação. Cada uma responde uma pergunta e pode falhar sozinha.

1. Cobertura:      todo prato à venda tem ficha técnica?
2. Prato:          o custo recalculado do zero bate ao centavo com o registrado?
3. Preparos:       o custo por kg/L recalculado de cada preparo bate com o registrado?
4. Caça-drift:     algum custo está digitado (chumbado) em vez de calculado?
5. Furos:          algum insumo usado no cardápio está sem cotação ou com custo zero?

Bater na camada 2 não basta: um insumo zerado entra como R$ 0,00 dos dois lados
e a conta fecha. Por isso a camada 5 existe e um prato com furo nunca conta
como "ao centavo".
"""

from __future__ import annotations

from dataclasses import dataclass, field

from .arvore import Furo, No, arvore_prato, custo_preparo, preparos_na_arvore
from .model import Base

TOLERANCIA = 0.01  # R$ por porção (prato) ou por kg/L (preparo)

BATE, DIVERGE, FURO, SEM_FICHA = "bate", "diverge", "furo", "sem ficha"


def bate(a: float, b: float, tol: float = TOLERANCIA) -> bool:
    # arredonda a diferença para não depender de ruído de ponto flutuante
    return round(abs(a - b), 6) <= tol


@dataclass
class ResultadoPreparo:
    id: str
    nome: str
    unidade_ref: str              # kg | L | un
    recalculado: float
    registrado: float | None
    origem: str | None
    status: str                   # bate | diverge | sem registro

    @property
    def diferenca(self) -> float | None:
        return None if self.registrado is None else self.recalculado - self.registrado


@dataclass
class ResultadoPrato:
    id: str
    nome: str
    categoria: str
    preco_venda: float
    status: str
    recalculado: float | None = None
    registrado: float | None = None
    origem: str | None = None
    furos: list[Furo] = field(default_factory=list)
    causa: str = ""
    preparos_divergentes: list[str] = field(default_factory=list)
    arvore: No | None = None

    @property
    def diferenca(self) -> float | None:
        if self.recalculado is None or self.registrado is None:
            return None
        return self.recalculado - self.registrado

    def cmv(self, valor: float | None) -> float | None:
        if valor is None or not self.preco_venda:
            return None
        return valor / self.preco_venda * 100


@dataclass
class ItemDrift:
    tipo: str
    id: str
    nome: str
    registrado: float
    recalculado: float
    situacao: str  # drift (já diverge) | risco (bate hoje, descola no próximo reajuste)


@dataclass
class FuroAgregado:
    insumo_id: str
    insumo: str
    motivo: str
    pratos: list[str]


@dataclass
class Camada:
    numero: int
    nome: str
    pergunta: str
    ok: int
    total: int

    @property
    def passou(self) -> bool:
        return self.ok == self.total


@dataclass
class Relatorio:
    pratos: list[ResultadoPrato]          # só os pratos à venda
    preparos: list[ResultadoPreparo]
    drift: list[ItemDrift]
    furos: list[FuroAgregado]
    camadas: list[Camada]

    @property
    def ao_centavo(self) -> int:
        return sum(1 for p in self.pratos if p.status == BATE)

    def prato(self, prato_id: str) -> ResultadoPrato:
        return next(p for p in self.pratos if p.id == prato_id)


def _unidade_ref(dimensao: str) -> tuple[str, float]:
    return {"massa": ("kg", 1000.0), "volume": ("L", 1000.0), "unidade": ("un", 1.0)}[dimensao]


def verificar_preparos(base: Base) -> list[ResultadoPreparo]:
    saida = []
    for pid, prep in base.preparos.items():
        unit, _furos, _ = custo_preparo(base, pid)
        ref, fator = _unidade_ref(prep.dimensao)
        recalc = unit * fator
        reg = base.registros.get(("preparo", pid))
        if reg is None:
            status = "sem registro"
        else:
            status = BATE if bate(recalc, reg.valor) else DIVERGE
        saida.append(ResultadoPreparo(pid, prep.nome, ref, recalc,
                                      reg.valor if reg else None, reg.origem if reg else None, status))
    return saida


def verificar_pratos(base: Base, preparos: list[ResultadoPreparo]) -> list[ResultadoPrato]:
    divergentes = {p.id for p in preparos if p.status == DIVERGE}
    saida = []
    for pid, prato in base.cardapio.items():
        if not prato.a_venda:
            continue  # fora de venda não entra no denominador
        r = ResultadoPrato(pid, prato.nome, prato.categoria, prato.preco_venda, SEM_FICHA)
        if pid not in base.fichas:
            r.causa = "prato à venda sem ficha técnica"
            saida.append(r)
            continue
        arv = arvore_prato(base, pid)
        reg = base.registros.get(("prato", pid))
        r.arvore = arv
        r.recalculado = arv.custo
        r.registrado = reg.valor if reg else None
        r.origem = reg.origem if reg else None
        r.furos = sorted(arv.furos, key=lambda f: f.insumo)

        if reg is None or not bate(arv.custo, reg.valor):
            r.status = DIVERGE
            suspeitos = sorted(preparos_na_arvore(arv) & divergentes)
            r.preparos_divergentes = suspeitos
            if reg is None:
                r.causa = "sem custo registrado na planilha"
            elif suspeitos:
                nomes = ", ".join(base.nome(s) for s in suspeitos)
                r.causa = f"vem do preparo {nomes}"
            else:
                r.causa = "preparos conferem; a diferença está nas linhas da própria ficha"
        elif r.furos:
            r.status = FURO
            r.causa = "bate ao centavo, mas usa insumo sem custo confiável"
        else:
            r.status = BATE
        saida.append(r)
    return saida


def cacar_drift(pratos: list[ResultadoPrato], preparos: list[ResultadoPreparo]) -> list[ItemDrift]:
    saida = []
    for p in preparos:
        if p.origem == "digitado":
            sit = "risco" if p.status == BATE else "drift"
            saida.append(ItemDrift("preparo", p.id, p.nome, p.registrado, p.recalculado, sit))
    for p in pratos:
        if p.origem == "digitado":
            sit = "risco" if bate(p.recalculado, p.registrado) else "drift"
            saida.append(ItemDrift("prato", p.id, p.nome, p.registrado, p.recalculado, sit))
    return saida


def agregar_furos(pratos: list[ResultadoPrato]) -> list[FuroAgregado]:
    por_insumo: dict[str, FuroAgregado] = {}
    for p in pratos:
        for f in p.furos:
            ag = por_insumo.setdefault(f.insumo_id, FuroAgregado(f.insumo_id, f.insumo, f.motivo, []))
            ag.pratos.append(p.nome)
    return sorted(por_insumo.values(), key=lambda a: a.insumo)


def reconciliar(base: Base) -> Relatorio:
    preparos = verificar_preparos(base)
    pratos = verificar_pratos(base, preparos)
    drift = cacar_drift(pratos, preparos)
    furos = agregar_furos(pratos)

    com_ficha = [p for p in pratos if p.status != SEM_FICHA]
    prep_reg = [p for p in preparos if p.registrado is not None]
    n_registros = len(prep_reg) + sum(1 for p in com_ficha if p.registrado is not None)
    camadas = [
        Camada(1, "Cobertura", "Todo prato à venda tem ficha técnica?",
               len(com_ficha), len(pratos)),
        Camada(2, "Prato ao centavo", "O custo recalculado do zero bate com o registrado?",
               sum(1 for p in com_ficha if p.status != DIVERGE), len(com_ficha)),
        Camada(3, "Preparos", "O custo por kg/L de cada preparo bate com o registrado?",
               sum(1 for p in prep_reg if p.status == BATE), len(prep_reg)),
        Camada(4, "Caça-drift", "Todo custo registrado é calculado (nenhum digitado)?",
               n_registros - len(drift), n_registros),
        Camada(5, "Furos", "Todo insumo usado tem cotação e custo maior que zero?",
               sum(1 for p in com_ficha if not p.furos), len(com_ficha)),
    ]
    return Relatorio(pratos, preparos, drift, furos, camadas)
