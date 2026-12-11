"""Lista única de pendências: uma linha por causa, com quem destrava."""

import copy
import os
import unittest

from custos.camadas import reconciliar
from custos.loader import carregar_base
from custos.model import Item
from custos.pendencias import COZINHA, CUSTOS, SUPRIMENTOS, montar_pendencias

DATA = os.path.join(os.path.dirname(__file__), "..", "data")


class TestPendencias(unittest.TestCase):
    def setUp(self):
        self.base = carregar_base(DATA)

    def test_lista_da_base_ficticia(self):
        pend = montar_pendencias(reconciliar(self.base))
        self.assertEqual({(p.quem, p.item) for p in pend}, {
            (COZINHA, "Sopa de legumes"),
            (SUPRIMENTOS, "Alcaparra"),
            (SUPRIMENTOS, "Rúcula"),
            (CUSTOS, "Bolo de chocolate com calda"),
            (CUSTOS, "Molho de tomate"),
            (CUSTOS, "Espaguete alho e óleo"),
        })

    def test_mesmo_insumo_em_varios_pratos_vira_uma_pendencia(self):
        b = copy.deepcopy(self.base)
        b.fichas["D01"].append(Item("I24", 10, "g"))  # rúcula também no risoto
        pend = montar_pendencias(reconciliar(b))
        rucula = [p for p in pend if p.item == "Rúcula"]
        self.assertEqual(len(rucula), 1)
        self.assertIn("2 pratos", rucula[0].por_que_importa)

    def test_preparo_culpado_vira_uma_pendencia_com_o_impacto_somado(self):
        pend = montar_pendencias(reconciliar(self.base))
        molho = [p for p in pend if p.item == "Molho de tomate"]
        self.assertEqual(len(molho), 1)
        self.assertIn("2 pratos", molho[0].por_que_importa)
        self.assertIn("digitado", molho[0].o_que_precisa)

    def test_ordem_prioridade_e_terceiros_primeiro(self):
        pend = montar_pendencias(reconciliar(self.base))
        self.assertEqual(pend[-1].prioridade, "baixa")
        altas = [p for p in pend if p.prioridade == "alta"]
        viu_nossa = False
        for p in altas:
            if not p.de_terceiro:
                viu_nossa = True
            else:
                self.assertFalse(viu_nossa, "pendência de terceiro depois de uma nossa")


if __name__ == "__main__":
    unittest.main()
