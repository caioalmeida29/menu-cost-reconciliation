"""Camadas de verificação sobre a base fictícia do Bistrô Exemplo."""

import copy
import os
import unittest

from custos.camadas import BATE, DIVERGE, FURO, SEM_FICHA, bate, reconciliar
from custos.loader import carregar_base

DATA = os.path.join(os.path.dirname(__file__), "..", "data")


class TestCamadas(unittest.TestCase):
    def setUp(self):
        self.base = carregar_base(DATA)
        self.rel = reconciliar(self.base)

    def test_cardapio_ao_centavo(self):
        self.assertEqual((self.rel.ao_centavo, len(self.rel.pratos)), (5, 11))

    def test_fora_de_venda_nao_entra_no_denominador(self):
        ids = {p.id for p in self.rel.pratos}
        self.assertNotIn("D09", ids)  # torta fora de venda, sem ficha: não é pendência
        self.assertEqual(self.rel.prato("D08").status, SEM_FICHA)

    def test_divergencia_aponta_o_preparo_como_causa_raiz(self):
        for pid in ("D03", "D07"):
            p = self.rel.prato(pid)
            self.assertEqual(p.status, DIVERGE)
            self.assertEqual(p.preparos_divergentes, ["P02"])
            self.assertAlmostEqual(p.diferenca, 0.48, places=2)

    def test_divergencia_sem_preparo_culpado_aponta_a_ficha(self):
        p = self.rel.prato("D06")
        self.assertEqual(p.status, DIVERGE)
        self.assertEqual(p.preparos_divergentes, [])
        self.assertIn("própria ficha", p.causa)

    def test_bater_ao_centavo_nao_basta_quando_ha_furo(self):
        # Alcaparra zerada entra como R$ 0 dos dois lados: a conta fecha, o custo não.
        p = self.rel.prato("D04")
        self.assertTrue(bate(p.recalculado, p.registrado))
        self.assertEqual(p.status, FURO)

    def test_caca_drift_separa_drift_de_risco(self):
        situacao = {d.nome: d.situacao for d in self.rel.drift}
        self.assertEqual(situacao, {"Molho de tomate": "drift", "Espaguete alho e óleo": "risco"})
        # digitado que bate continua ao centavo: o risco vai para a lista, não derruba o prato
        self.assertEqual(self.rel.prato("D11").status, BATE)

    def test_tolerancia_de_um_centavo(self):
        self.assertTrue(bate(10.00, 10.01))
        self.assertFalse(bate(10.00, 10.02))

    def test_consertar_na_fonte_fecha_a_divergencia(self):
        # Trocar o valor digitado do molho pelo cálculo resolve os dois pratos de uma vez.
        b = copy.deepcopy(self.base)
        molho = next(r for r in self.rel.preparos if r.id == "P02")
        b.registros[("preparo", "P02")].valor = round(molho.recalculado, 2)
        b.registros[("preparo", "P02")].origem = "formula"
        for pid in ("D03", "D07"):
            b.registros[("prato", pid)].valor = round(self.rel.prato(pid).recalculado, 2)
        rel = reconciliar(b)
        self.assertEqual(rel.prato("D03").status, BATE)
        self.assertEqual(rel.prato("D07").status, BATE)
        self.assertEqual(rel.ao_centavo, 7)

    def test_reconciliar_nao_altera_a_base(self):
        antes = {k: (r.valor, r.origem) for k, r in self.base.registros.items()}
        reconciliar(self.base)
        self.assertEqual(antes, {k: (r.valor, r.origem) for k, r in self.base.registros.items()})


if __name__ == "__main__":
    unittest.main()
