"""
Linha de comando da demonstração.

Uso:
    python -m custos                         (relatório de reconciliação)
    python -m custos --prato D04             (árvore de custo de um prato)
    python -m custos --contraprova           (prova que a checagem consegue falhar)
    python -m custos --exportar-app app/data.js
"""

from __future__ import annotations

import argparse
import os
import sys

from .arvore import arvore_prato
from .camadas import DIVERGE, SEM_FICHA, reconciliar
from .contraprova import rodar_contraprova
from .exportar import exportar_js
from .loader import carregar_base
from .pendencias import montar_pendencias
from .report import montar_arvore, montar_contraprova, montar_relatorio

AQUI = os.path.dirname(os.path.abspath(__file__))
DATA_PADRAO = os.path.normpath(os.path.join(AQUI, "..", "..", "data"))
RESTAURANTE = "Bistrô Exemplo"


def main(argv=None) -> int:
    p = argparse.ArgumentParser(description="Reconciliação do custo do cardápio em camadas.")
    p.add_argument("--data", default=DATA_PADRAO, help="Pasta com os CSVs.")
    p.add_argument("--prato", help="Mostra a árvore de custo de um prato (id, ex.: D04).")
    p.add_argument("--contraprova", action="store_true", help="Roda os casos que têm que passar e falhar.")
    p.add_argument("--exportar-app", metavar="ARQUIVO", help="Gera o data.js do painel estático.")
    args = p.parse_args(argv)

    try:
        sys.stdout.reconfigure(encoding="utf-8")
    except (AttributeError, ValueError):
        pass

    base = carregar_base(args.data)

    if args.prato:
        if args.prato not in base.fichas:
            print(f"{args.prato}: prato sem ficha técnica (ou id inexistente).")
            return 1
        print(montar_arvore(arvore_prato(base, args.prato)))
        return 0

    if args.contraprova:
        casos = rodar_contraprova(base)
        print(montar_contraprova(casos))
        return 0 if all(c.ok for c in casos) else 1

    if args.exportar_app:
        exportar_js(base, rodar_contraprova(base), RESTAURANTE, args.exportar_app)
        print(f"Painel atualizado: {args.exportar_app}")
        return 0

    rel = reconciliar(base)
    print(montar_relatorio(rel, montar_pendencias(rel), RESTAURANTE))
    print()
    pendente = any(p.status in (DIVERGE, SEM_FICHA) for p in rel.pratos) or rel.furos
    return 2 if pendente else 0


if __name__ == "__main__":
    raise SystemExit(main())
