"""Árvore de custo: preço de compra -> preparo (com rendimento) -> prato."""

import copy
import os
import unittest

from custos.arvore import CUSTO_ZERADO, SEM_COTACAO, CicloDePreparo, arvore_prato, custo_preparo
from custos.loader import carregar_base
from custos.model import Item
from custos.units import UnidadeInvalida, para_base

DATA = os.path.join(os.path.dirname(__file__), "..", "data")


class TestUnidades(unittest.TestCase):
    def test_converte_para_unidade_base(self):
        self.assertEqual(para_base(1.5, "kg"), (1500.0, "massa"))
        self.assertEqual(para_base(2, "L"), (2000.0, "volume"))
        self.assertEqual(para_base(3, "un"), (3.0, "unidade"))

    def test_unidade_desconhecida_e_erro_explicito(self):
        with self.assertRaises(UnidadeInvalida):
            para_base(1, "xícara")


class TestArvore(unittest.TestCase):
    def setUp(self):
        self.base = carregar_base(DATA)

    def test_rendimento_carrega_a_perda_de_coccao(self):
        # 1 kg de frango cru rende 720 g grelhado: o grama pronto custa mais que o cru.
        unit, furos, _ = custo_preparo(self.base, "P04")
        esperado = (21.00 + 20 * 38.00 / 500 + 10 * 2.40 / 1000 + 2 * 9.00 / 100) / 720
        self.assertAlmostEqual(unit, esperado, places=9)
        self.assertGreater(unit, 21.00 / 1000)
        self.assertEqual(furos, set())

    def test_preparo_dentro_de_preparo_sobe_pela_arvore(self):
        # A base de risoto usa caldo de legumes; mudar a cenoura muda o risoto.
        antes = arvore_prato(self.base, "D01").custo
        b = copy.deepcopy(self.base)
        b.insumos["I12"].preco_embalagem *= 2
        self.assertGreater(arvore_prato(b, "D01").custo, antes)

    def test_soma_dos_filhos_e_o_custo_do_prato(self):
        arv = arvore_prato(self.base, "D04")
        self.assertAlmostEqual(sum(f.custo for f in arv.filhos), arv.custo, places=9)
        for f in arv.filhos:
            if f.filhos:
                self.assertAlmostEqual(sum(n.custo for n in f.filhos), f.custo, places=9)

    def test_furo_e_marcado_e_herdado_pelo_prato(self):
        motivos = {f.insumo: f.motivo for f in arvore_prato(self.base, "D04").furos}
        self.assertEqual(motivos, {"Alcaparra": CUSTO_ZERADO})
        motivos = {f.insumo: f.motivo for f in arvore_prato(self.base, "D05").furos}
        self.assertEqual(motivos, {"Rúcula": SEM_COTACAO})

    def test_unidade_incompativel_nao_e_adivinhada(self):
        # Ovo é comprado por unidade; "50 g de ovo" não tem conversão segura.
        b = copy.deepcopy(self.base)
        b.fichas["D12"].append(Item("I17", 50, "g"))
        with self.assertRaises(UnidadeInvalida):
            arvore_prato(b, "D12")

    def test_ciclo_entre_preparos_e_erro(self):
        b = copy.deepcopy(self.base)
        b.preparos["P01"].itens.append(Item("P06", 10, "g"))  # caldo usa risoto que usa caldo
        with self.assertRaises(CicloDePreparo):
            custo_preparo(b, "P06")

    def test_componente_inexistente_e_erro(self):
        b = copy.deepcopy(self.base)
        b.fichas["D12"].append(Item("I99", 10, "g"))
        with self.assertRaises(ValueError):
            arvore_prato(b, "D12")


if __name__ == "__main__":
    unittest.main()
