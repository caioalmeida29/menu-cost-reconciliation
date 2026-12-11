"""Contraprova: a checagem tem que conseguir falhar."""

import os
import unittest
from unittest import mock

from custos import camadas
from custos.contraprova import rodar_contraprova
from custos.loader import carregar_base

DATA = os.path.join(os.path.dirname(__file__), "..", "data")


class TestContraprova(unittest.TestCase):
    def setUp(self):
        self.base = carregar_base(DATA)

    def test_casos_limpos_passam_e_fabricados_falham(self):
        casos = rodar_contraprova(self.base)
        self.assertTrue(all(c.ok for c in casos), [c for c in casos if not c.ok])
        esperados = {c.esperado for c in casos}
        self.assertEqual(esperados, {"bate", "diverge", "furo"})

    def test_checagem_cega_e_denunciada(self):
        # Um verificador que sempre diz "bate" passaria em tudo. A contraprova não deixa.
        with mock.patch.object(camadas, "bate", lambda a, b, tol=0.01: True):
            casos = rodar_contraprova(self.base)
        self.assertFalse(all(c.ok for c in casos))

    def test_checagem_paranoica_tambem_e_denunciada(self):
        # O contrário: acusar diferença por qualquer meio centavo de arredondamento também não
        # serve. Sem nenhum prato limpo, a contraprova se recusa a rodar em vez de aprovar.
        with mock.patch.object(camadas, "bate", lambda a, b, tol=0.01: a == b):
            with self.assertRaises(ValueError):
                rodar_contraprova(self.base)

    def test_contraprova_nao_mexe_na_base_original(self):
        antes = {k: r.valor for k, r in self.base.registros.items()}
        precos = {k: i.preco_embalagem for k, i in self.base.insumos.items()}
        rodar_contraprova(self.base)
        self.assertEqual(antes, {k: r.valor for k, r in self.base.registros.items()})
        self.assertEqual(precos, {k: i.preco_embalagem for k, i in self.base.insumos.items()})


if __name__ == "__main__":
    unittest.main()
