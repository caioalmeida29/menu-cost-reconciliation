// Gerado por: python -m custos --exportar-app app/data.js
// Dados 100% fictícios. Não edite à mão: rode o comando de novo.
const DADOS = {
 "restaurante": "Bistrô Exemplo",
 "tolerancia": 0.01,
 "cenarios": {
  "atual": {
   "aoCentavo": 5,
   "total": 11,
   "camadas": [
    {
     "numero": 1,
     "nome": "Cobertura",
     "pergunta": "Todo prato à venda tem ficha técnica?",
     "ok": 10,
     "total": 11
    },
    {
     "numero": 2,
     "nome": "Prato ao centavo",
     "pergunta": "O custo recalculado do zero bate com o registrado?",
     "ok": 7,
     "total": 10
    },
    {
     "numero": 3,
     "nome": "Preparos",
     "pergunta": "O custo por kg/L de cada preparo bate com o registrado?",
     "ok": 7,
     "total": 8
    },
    {
     "numero": 4,
     "nome": "Caça-drift",
     "pergunta": "Todo custo registrado é calculado (nenhum digitado)?",
     "ok": 16,
     "total": 18
    },
    {
     "numero": 5,
     "nome": "Furos",
     "pergunta": "Todo insumo usado tem cotação e custo maior que zero?",
     "ok": 8,
     "total": 10
    }
   ],
   "pratos": [
    {
     "id": "D01",
     "nome": "Risoto de cogumelos",
     "categoria": "Principais",
     "preco": 68.0,
     "status": "bate",
     "registrado": 14.22,
     "recalculado": 14.218487499999998,
     "origem": "formula",
     "causa": "",
     "preparosDivergentes": [],
     "furos": [],
     "arvore": {
      "nome": "Risoto de cogumelos",
      "tipo": "prato",
      "qtd": 1,
      "un": "porção",
      "custo": 14.2185,
      "furo": false,
      "filhos": [
       {
        "nome": "Base de risoto",
        "tipo": "preparo",
        "qtd": 250.0,
        "un": "g",
        "custo": 4.8972,
        "furo": false,
        "filhos": [
         {
          "nome": "Arroz arbóreo",
          "tipo": "insumo",
          "qtd": 104.167,
          "un": "g",
          "custo": 3.3333,
          "furo": false,
          "filhos": []
         },
         {
          "nome": "Cebola",
          "tipo": "insumo",
          "qtd": 15.625,
          "un": "g",
          "custo": 0.0938,
          "furo": false,
          "filhos": []
         },
         {
          "nome": "Manteiga",
          "tipo": "insumo",
          "qtd": 5.208,
          "un": "g",
          "custo": 0.2292,
          "furo": false,
          "filhos": []
         },
         {
          "nome": "Vinho branco seco",
          "tipo": "insumo",
          "qtd": 20.833,
          "un": "ml",
          "custo": 1.0,
          "furo": false,
          "filhos": []
         },
         {
          "nome": "Caldo de legumes",
          "tipo": "preparo",
          "qtd": 156.25,
          "un": "ml",
          "custo": 0.2409,
          "furo": false,
          "filhos": [
           {
            "nome": "Cebola",
            "tipo": "insumo",
            "qtd": 15.625,
            "un": "g",
            "custo": 0.0938,
            "furo": false,
            "filhos": []
           },
           {
            "nome": "Cenoura",
            "tipo": "insumo",
            "qtd": 15.625,
            "un": "g",
            "custo": 0.075,
            "furo": false,
            "filhos": []
           },
           {
            "nome": "Salsão",
            "tipo": "insumo",
            "qtd": 7.812,
            "un": "g",
            "custo": 0.0703,
            "furo": false,
            "filhos": []
           },
           {
            "nome": "Sal",
            "tipo": "insumo",
            "qtd": 0.781,
            "un": "g",
            "custo": 0.0019,
            "furo": false,
            "filhos": []
           }
          ]
         }
        ]
       },
       {
        "nome": "Cogumelo fresco",
        "tipo": "insumo",
        "qtd": 120.0,
        "un": "g",
        "custo": 5.76,
        "furo": false,
        "filhos": []
       },
       {
        "nome": "Queijo parmesão",
        "tipo": "insumo",
        "qtd": 30.0,
        "un": "g",
        "custo": 2.67,
        "furo": false,
        "filhos": []
       },
       {
        "nome": "Manteiga",
        "tipo": "insumo",
        "qtd": 15.0,
        "un": "g",
        "custo": 0.66,
        "furo": false,
        "filhos": []
       },
       {
        "nome": "Caldo de legumes",
        "tipo": "preparo",
        "qtd": 150.0,
        "un": "ml",
        "custo": 0.2313,
        "furo": false,
        "filhos": [
         {
          "nome": "Cebola",
          "tipo": "insumo",
          "qtd": 15.0,
          "un": "g",
          "custo": 0.09,
          "furo": false,
          "filhos": []
         },
         {
          "nome": "Cenoura",
          "tipo": "insumo",
          "qtd": 15.0,
          "un": "g",
          "custo": 0.072,
          "furo": false,
          "filhos": []
         },
         {
          "nome": "Salsão",
          "tipo": "insumo",
          "qtd": 7.5,
          "un": "g",
          "custo": 0.0675,
          "furo": false,
          "filhos": []
         },
         {
          "nome": "Sal",
          "tipo": "insumo",
          "qtd": 0.75,
          "un": "g",
          "custo": 0.0018,
          "furo": false,
          "filhos": []
         }
        ]
       }
      ]
     }
    },
    {
     "id": "D02",
     "nome": "Frango grelhado com purê",
     "categoria": "Principais",
     "preco": 54.0,
     "status": "bate",
     "registrado": 8.08,
     "recalculado": 8.07684,
     "origem": "formula",
     "causa": "",
     "preparosDivergentes": [],
     "furos": [],
     "arvore": {
      "nome": "Frango grelhado com purê",
      "tipo": "prato",
      "qtd": 1,
      "un": "porção",
      "custo": 8.0768,
      "furo": false,
      "filhos": [
       {
        "nome": "Frango grelhado (porcionado)",
        "tipo": "preparo",
        "qtd": 180.0,
        "un": "g",
        "custo": 5.681,
        "furo": false,
        "filhos": [
         {
          "nome": "Peito de frango",
          "tipo": "insumo",
          "qtd": 250.0,
          "un": "g",
          "custo": 5.25,
          "furo": false,
          "filhos": []
         },
         {
          "nome": "Azeite",
          "tipo": "insumo",
          "qtd": 5.0,
          "un": "ml",
          "custo": 0.38,
          "furo": false,
          "filhos": []
         },
         {
          "nome": "Sal",
          "tipo": "insumo",
          "qtd": 2.5,
          "un": "g",
          "custo": 0.006,
          "furo": false,
          "filhos": []
         },
         {
          "nome": "Pimenta-do-reino",
          "tipo": "insumo",
          "qtd": 0.5,
          "un": "g",
          "custo": 0.045,
          "furo": false,
          "filhos": []
         }
        ]
       },
       {
        "nome": "Purê de batata",
        "tipo": "preparo",
        "qtd": 200.0,
        "un": "g",
        "custo": 2.0158,
        "furo": false,
        "filhos": [
         {
          "nome": "Batata",
          "tipo": "insumo",
          "qtd": 200.0,
          "un": "g",
          "custo": 1.1,
          "furo": false,
          "filhos": []
         },
         {
          "nome": "Manteiga",
          "tipo": "insumo",
          "qtd": 16.0,
          "un": "g",
          "custo": 0.704,
          "furo": false,
          "filhos": []
         },
         {
          "nome": "Leite integral",
          "tipo": "insumo",
          "qtd": 40.0,
          "un": "ml",
          "custo": 0.208,
          "furo": false,
          "filhos": []
         },
         {
          "nome": "Sal",
          "tipo": "insumo",
          "qtd": 1.6,
          "un": "g",
          "custo": 0.0038,
          "furo": false,
          "filhos": []
         }
        ]
       },
       {
        "nome": "Azeite",
        "tipo": "insumo",
        "qtd": 5.0,
        "un": "ml",
        "custo": 0.38,
        "furo": false,
        "filhos": []
       }
      ]
     }
    },
    {
     "id": "D03",
     "nome": "Espaguete ao sugo",
     "categoria": "Massas",
     "preco": 46.0,
     "status": "diverge",
     "registrado": 7.34,
     "recalculado": 7.82284,
     "origem": "formula",
     "causa": "vem do preparo Molho de tomate",
     "preparosDivergentes": [
      "P02"
     ],
     "furos": [],
     "arvore": {
      "nome": "Espaguete ao sugo",
      "tipo": "prato",
      "qtd": 1,
      "un": "porção",
      "custo": 7.8228,
      "furo": false,
      "filhos": [
       {
        "nome": "Espaguete seco",
        "tipo": "insumo",
        "qtd": 120.0,
        "un": "g",
        "custo": 2.376,
        "furo": false,
        "filhos": []
       },
       {
        "nome": "Molho de tomate",
        "tipo": "preparo",
        "qtd": 150.0,
        "un": "g",
        "custo": 3.7318,
        "furo": false,
        "filhos": [
         {
          "nome": "Tomate pelado (lata)",
          "tipo": "insumo",
          "qtd": 160.0,
          "un": "g",
          "custo": 3.04,
          "furo": false,
          "filhos": []
         },
         {
          "nome": "Azeite",
          "tipo": "insumo",
          "qtd": 6.0,
          "un": "ml",
          "custo": 0.456,
          "furo": false,
          "filhos": []
         },
         {
          "nome": "Alho",
          "tipo": "insumo",
          "qtd": 4.0,
          "un": "g",
          "custo": 0.112,
          "furo": false,
          "filhos": []
         },
         {
          "nome": "Cebola",
          "tipo": "insumo",
          "qtd": 20.0,
          "un": "g",
          "custo": 0.12,
          "furo": false,
          "filhos": []
         },
         {
          "nome": "Sal",
          "tipo": "insumo",
          "qtd": 1.6,
          "un": "g",
          "custo": 0.0038,
          "furo": false,
          "filhos": []
         }
        ]
       },
       {
        "nome": "Queijo parmesão",
        "tipo": "insumo",
        "qtd": 15.0,
        "un": "g",
        "custo": 1.335,
        "furo": false,
        "filhos": []
       },
       {
        "nome": "Azeite",
        "tipo": "insumo",
        "qtd": 5.0,
        "un": "ml",
        "custo": 0.38,
        "furo": false,
        "filhos": []
       }
      ]
     }
    },
    {
     "id": "D04",
     "nome": "Salmão com molho de alcaparras",
     "categoria": "Principais",
     "preco": 89.0,
     "status": "furo",
     "registrado": 18.54,
     "recalculado": 18.537901818181815,
     "origem": "formula",
     "causa": "bate ao centavo, mas usa insumo sem custo confiável",
     "preparosDivergentes": [],
     "furos": [
      {
       "insumo": "Alcaparra",
       "motivo": "custo zerado no cadastro"
      }
     ],
     "arvore": {
      "nome": "Salmão com molho de alcaparras",
      "tipo": "prato",
      "qtd": 1,
      "un": "porção",
      "custo": 18.5379,
      "furo": false,
      "filhos": [
       {
        "nome": "Salmão grelhado",
        "tipo": "preparo",
        "qtd": 160.0,
        "un": "g",
        "custo": 16.1078,
        "furo": false,
        "filhos": [
         {
          "nome": "Salmão",
          "tipo": "insumo",
          "qtd": 200.0,
          "un": "g",
          "custo": 15.8,
          "furo": false,
          "filhos": []
         },
         {
          "nome": "Azeite",
          "tipo": "insumo",
          "qtd": 4.0,
          "un": "ml",
          "custo": 0.304,
          "furo": false,
          "filhos": []
         },
         {
          "nome": "Sal",
          "tipo": "insumo",
          "qtd": 1.6,
          "un": "g",
          "custo": 0.0038,
          "furo": false,
          "filhos": []
         }
        ]
       },
       {
        "nome": "Molho de alcaparras",
        "tipo": "preparo",
        "qtd": 40.0,
        "un": "g",
        "custo": 0.9182,
        "furo": false,
        "filhos": [
         {
          "nome": "Manteiga",
          "tipo": "insumo",
          "qtd": 18.182,
          "un": "g",
          "custo": 0.8,
          "furo": false,
          "filhos": []
         },
         {
          "nome": "Alcaparra",
          "tipo": "insumo",
          "qtd": 10.909,
          "un": "g",
          "custo": 0.0,
          "furo": true,
          "filhos": []
         },
         {
          "nome": "Limão",
          "tipo": "insumo",
          "qtd": 18.182,
          "un": "g",
          "custo": 0.1182,
          "furo": false,
          "filhos": []
         }
        ]
       },
       {
        "nome": "Purê de batata",
        "tipo": "preparo",
        "qtd": 150.0,
        "un": "g",
        "custo": 1.5119,
        "furo": false,
        "filhos": [
         {
          "nome": "Batata",
          "tipo": "insumo",
          "qtd": 150.0,
          "un": "g",
          "custo": 0.825,
          "furo": false,
          "filhos": []
         },
         {
          "nome": "Manteiga",
          "tipo": "insumo",
          "qtd": 12.0,
          "un": "g",
          "custo": 0.528,
          "furo": false,
          "filhos": []
         },
         {
          "nome": "Leite integral",
          "tipo": "insumo",
          "qtd": 30.0,
          "un": "ml",
          "custo": 0.156,
          "furo": false,
          "filhos": []
         },
         {
          "nome": "Sal",
          "tipo": "insumo",
          "qtd": 1.2,
          "un": "g",
          "custo": 0.0029,
          "furo": false,
          "filhos": []
         }
        ]
       }
      ]
     }
    },
    {
     "id": "D05",
     "nome": "Salada de rúcula com parmesão",
     "categoria": "Entradas",
     "preco": 36.0,
     "status": "furo",
     "registrado": 2.67,
     "recalculado": 2.67,
     "origem": "formula",
     "causa": "bate ao centavo, mas usa insumo sem custo confiável",
     "preparosDivergentes": [],
     "furos": [
      {
       "insumo": "Rúcula",
       "motivo": "sem cotação"
      }
     ],
     "arvore": {
      "nome": "Salada de rúcula com parmesão",
      "tipo": "prato",
      "qtd": 1,
      "un": "porção",
      "custo": 2.67,
      "furo": false,
      "filhos": [
       {
        "nome": "Rúcula",
        "tipo": "insumo",
        "qtd": 80.0,
        "un": "g",
        "custo": 0.0,
        "furo": true,
        "filhos": []
       },
       {
        "nome": "Queijo parmesão",
        "tipo": "insumo",
        "qtd": 20.0,
        "un": "g",
        "custo": 1.78,
        "furo": false,
        "filhos": []
       },
       {
        "nome": "Azeite",
        "tipo": "insumo",
        "qtd": 10.0,
        "un": "ml",
        "custo": 0.76,
        "furo": false,
        "filhos": []
       },
       {
        "nome": "Limão",
        "tipo": "insumo",
        "qtd": 20.0,
        "un": "g",
        "custo": 0.13,
        "furo": false,
        "filhos": []
       }
      ]
     }
    },
    {
     "id": "D06",
     "nome": "Bolo de chocolate com calda",
     "categoria": "Sobremesas",
     "preco": 29.0,
     "status": "diverge",
     "registrado": 8.16,
     "recalculado": 9.459416666666666,
     "origem": "formula",
     "causa": "preparos conferem; a diferença está nas linhas da própria ficha",
     "preparosDivergentes": [],
     "furos": [],
     "arvore": {
      "nome": "Bolo de chocolate com calda",
      "tipo": "prato",
      "qtd": 1,
      "un": "porção",
      "custo": 9.4594,
      "furo": false,
      "filhos": [
       {
        "nome": "Farinha de trigo",
        "tipo": "insumo",
        "qtd": 60.0,
        "un": "g",
        "custo": 0.354,
        "furo": false,
        "filhos": []
       },
       {
        "nome": "Ovo",
        "tipo": "insumo",
        "qtd": 2.0,
        "un": "un",
        "custo": 2.6,
        "furo": false,
        "filhos": []
       },
       {
        "nome": "Açúcar",
        "tipo": "insumo",
        "qtd": 50.0,
        "un": "g",
        "custo": 0.245,
        "furo": false,
        "filhos": []
       },
       {
        "nome": "Manteiga",
        "tipo": "insumo",
        "qtd": 40.0,
        "un": "g",
        "custo": 1.76,
        "furo": false,
        "filhos": []
       },
       {
        "nome": "Chocolate meio amargo",
        "tipo": "insumo",
        "qtd": 40.0,
        "un": "g",
        "custo": 2.48,
        "furo": false,
        "filhos": []
       },
       {
        "nome": "Calda de chocolate",
        "tipo": "preparo",
        "qtd": 50.0,
        "un": "g",
        "custo": 2.0204,
        "furo": false,
        "filhos": [
         {
          "nome": "Chocolate meio amargo",
          "tipo": "insumo",
          "qtd": 25.0,
          "un": "g",
          "custo": 1.55,
          "furo": false,
          "filhos": []
         },
         {
          "nome": "Creme de leite",
          "tipo": "insumo",
          "qtd": 25.0,
          "un": "ml",
          "custo": 0.45,
          "furo": false,
          "filhos": []
         },
         {
          "nome": "Açúcar",
          "tipo": "insumo",
          "qtd": 4.167,
          "un": "g",
          "custo": 0.0204,
          "furo": false,
          "filhos": []
         }
        ]
       }
      ]
     }
    },
    {
     "id": "D07",
     "nome": "Berinjela à parmegiana",
     "categoria": "Principais",
     "preco": 52.0,
     "status": "diverge",
     "registrado": 10.83,
     "recalculado": 11.30884,
     "origem": "formula",
     "causa": "vem do preparo Molho de tomate",
     "preparosDivergentes": [
      "P02"
     ],
     "furos": [],
     "arvore": {
      "nome": "Berinjela à parmegiana",
      "tipo": "prato",
      "qtd": 1,
      "un": "porção",
      "custo": 11.3088,
      "furo": false,
      "filhos": [
       {
        "nome": "Berinjela",
        "tipo": "insumo",
        "qtd": 200.0,
        "un": "g",
        "custo": 1.4,
        "furo": false,
        "filhos": []
       },
       {
        "nome": "Farinha de trigo",
        "tipo": "insumo",
        "qtd": 30.0,
        "un": "g",
        "custo": 0.177,
        "furo": false,
        "filhos": []
       },
       {
        "nome": "Ovo",
        "tipo": "insumo",
        "qtd": 1.0,
        "un": "un",
        "custo": 1.3,
        "furo": false,
        "filhos": []
       },
       {
        "nome": "Molho de tomate",
        "tipo": "preparo",
        "qtd": 150.0,
        "un": "g",
        "custo": 3.7318,
        "furo": false,
        "filhos": [
         {
          "nome": "Tomate pelado (lata)",
          "tipo": "insumo",
          "qtd": 160.0,
          "un": "g",
          "custo": 3.04,
          "furo": false,
          "filhos": []
         },
         {
          "nome": "Azeite",
          "tipo": "insumo",
          "qtd": 6.0,
          "un": "ml",
          "custo": 0.456,
          "furo": false,
          "filhos": []
         },
         {
          "nome": "Alho",
          "tipo": "insumo",
          "qtd": 4.0,
          "un": "g",
          "custo": 0.112,
          "furo": false,
          "filhos": []
         },
         {
          "nome": "Cebola",
          "tipo": "insumo",
          "qtd": 20.0,
          "un": "g",
          "custo": 0.12,
          "furo": false,
          "filhos": []
         },
         {
          "nome": "Sal",
          "tipo": "insumo",
          "qtd": 1.6,
          "un": "g",
          "custo": 0.0038,
          "furo": false,
          "filhos": []
         }
        ]
       },
       {
        "nome": "Queijo parmesão",
        "tipo": "insumo",
        "qtd": 40.0,
        "un": "g",
        "custo": 3.56,
        "furo": false,
        "filhos": []
       },
       {
        "nome": "Azeite",
        "tipo": "insumo",
        "qtd": 15.0,
        "un": "ml",
        "custo": 1.14,
        "furo": false,
        "filhos": []
       }
      ]
     }
    },
    {
     "id": "D08",
     "nome": "Sopa de legumes",
     "categoria": "Entradas",
     "preco": 32.0,
     "status": "sem ficha",
     "registrado": null,
     "recalculado": null,
     "origem": null,
     "causa": "prato à venda sem ficha técnica",
     "preparosDivergentes": [],
     "furos": [],
     "arvore": null
    },
    {
     "id": "D10",
     "nome": "Creme de cogumelos",
     "categoria": "Entradas",
     "preco": 38.0,
     "status": "bate",
     "registrado": 8.93,
     "recalculado": 8.9303,
     "origem": "formula",
     "causa": "",
     "preparosDivergentes": [],
     "furos": [],
     "arvore": {
      "nome": "Creme de cogumelos",
      "tipo": "prato",
      "qtd": 1,
      "un": "porção",
      "custo": 8.9303,
      "furo": false,
      "filhos": [
       {
        "nome": "Cogumelo fresco",
        "tipo": "insumo",
        "qtd": 150.0,
        "un": "g",
        "custo": 7.2,
        "furo": false,
        "filhos": []
       },
       {
        "nome": "Caldo de legumes",
        "tipo": "preparo",
        "qtd": 250.0,
        "un": "ml",
        "custo": 0.3855,
        "furo": false,
        "filhos": [
         {
          "nome": "Cebola",
          "tipo": "insumo",
          "qtd": 25.0,
          "un": "g",
          "custo": 0.15,
          "furo": false,
          "filhos": []
         },
         {
          "nome": "Cenoura",
          "tipo": "insumo",
          "qtd": 25.0,
          "un": "g",
          "custo": 0.12,
          "furo": false,
          "filhos": []
         },
         {
          "nome": "Salsão",
          "tipo": "insumo",
          "qtd": 12.5,
          "un": "g",
          "custo": 0.1125,
          "furo": false,
          "filhos": []
         },
         {
          "nome": "Sal",
          "tipo": "insumo",
          "qtd": 1.25,
          "un": "g",
          "custo": 0.003,
          "furo": false,
          "filhos": []
         }
        ]
       },
       {
        "nome": "Creme de leite",
        "tipo": "insumo",
        "qtd": 50.0,
        "un": "ml",
        "custo": 0.9,
        "furo": false,
        "filhos": []
       },
       {
        "nome": "Manteiga",
        "tipo": "insumo",
        "qtd": 10.0,
        "un": "g",
        "custo": 0.44,
        "furo": false,
        "filhos": []
       },
       {
        "nome": "Sal",
        "tipo": "insumo",
        "qtd": 2.0,
        "un": "g",
        "custo": 0.0048,
        "furo": false,
        "filhos": []
       }
      ]
     }
    },
    {
     "id": "D11",
     "nome": "Espaguete alho e óleo",
     "categoria": "Massas",
     "preco": 42.0,
     "status": "bate",
     "registrado": 5.07,
     "recalculado": 5.0732,
     "origem": "digitado",
     "causa": "",
     "preparosDivergentes": [],
     "furos": [],
     "arvore": {
      "nome": "Espaguete alho e óleo",
      "tipo": "prato",
      "qtd": 1,
      "un": "porção",
      "custo": 5.0732,
      "furo": false,
      "filhos": [
       {
        "nome": "Espaguete seco",
        "tipo": "insumo",
        "qtd": 120.0,
        "un": "g",
        "custo": 2.376,
        "furo": false,
        "filhos": []
       },
       {
        "nome": "Alho",
        "tipo": "insumo",
        "qtd": 10.0,
        "un": "g",
        "custo": 0.28,
        "furo": false,
        "filhos": []
       },
       {
        "nome": "Azeite",
        "tipo": "insumo",
        "qtd": 20.0,
        "un": "ml",
        "custo": 1.52,
        "furo": false,
        "filhos": []
       },
       {
        "nome": "Sal",
        "tipo": "insumo",
        "qtd": 3.0,
        "un": "g",
        "custo": 0.0072,
        "furo": false,
        "filhos": []
       },
       {
        "nome": "Queijo parmesão",
        "tipo": "insumo",
        "qtd": 10.0,
        "un": "g",
        "custo": 0.89,
        "furo": false,
        "filhos": []
       }
      ]
     }
    },
    {
     "id": "D12",
     "nome": "Mousse de chocolate",
     "categoria": "Sobremesas",
     "preco": 26.0,
     "status": "bate",
     "registrado": 6.56,
     "recalculado": 6.558,
     "origem": "formula",
     "causa": "",
     "preparosDivergentes": [],
     "furos": [],
     "arvore": {
      "nome": "Mousse de chocolate",
      "tipo": "prato",
      "qtd": 1,
      "un": "porção",
      "custo": 6.558,
      "furo": false,
      "filhos": [
       {
        "nome": "Chocolate meio amargo",
        "tipo": "insumo",
        "qtd": 60.0,
        "un": "g",
        "custo": 3.72,
        "furo": false,
        "filhos": []
       },
       {
        "nome": "Creme de leite",
        "tipo": "insumo",
        "qtd": 80.0,
        "un": "ml",
        "custo": 1.44,
        "furo": false,
        "filhos": []
       },
       {
        "nome": "Açúcar",
        "tipo": "insumo",
        "qtd": 20.0,
        "un": "g",
        "custo": 0.098,
        "furo": false,
        "filhos": []
       },
       {
        "nome": "Ovo",
        "tipo": "insumo",
        "qtd": 1.0,
        "un": "un",
        "custo": 1.3,
        "furo": false,
        "filhos": []
       }
      ]
     }
    }
   ],
   "preparos": [
    {
     "id": "P01",
     "nome": "Caldo de legumes",
     "un": "L",
     "registrado": 1.54,
     "recalculado": 1.5419999999999998,
     "origem": "formula",
     "status": "bate"
    },
    {
     "id": "P02",
     "nome": "Molho de tomate",
     "un": "kg",
     "registrado": 21.68,
     "recalculado": 24.878933333333332,
     "origem": "digitado",
     "status": "diverge"
    },
    {
     "id": "P03",
     "nome": "Purê de batata",
     "un": "kg",
     "registrado": 10.08,
     "recalculado": 10.0792,
     "origem": "formula",
     "status": "bate"
    },
    {
     "id": "P04",
     "nome": "Frango grelhado (porcionado)",
     "un": "kg",
     "registrado": 31.56,
     "recalculado": 31.56111111111111,
     "origem": "formula",
     "status": "bate"
    },
    {
     "id": "P05",
     "nome": "Calda de chocolate",
     "un": "kg",
     "registrado": 40.41,
     "recalculado": 40.40833333333334,
     "origem": "formula",
     "status": "bate"
    },
    {
     "id": "P06",
     "nome": "Base de risoto",
     "un": "kg",
     "registrado": 19.59,
     "recalculado": 19.588749999999997,
     "origem": "formula",
     "status": "bate"
    },
    {
     "id": "P07",
     "nome": "Salmão grelhado",
     "un": "kg",
     "registrado": 100.67,
     "recalculado": 100.67399999999999,
     "origem": "formula",
     "status": "bate"
    },
    {
     "id": "P08",
     "nome": "Molho de alcaparras",
     "un": "kg",
     "registrado": 22.95,
     "recalculado": 22.954545454545453,
     "origem": "formula",
     "status": "bate"
    }
   ],
   "drift": [
    {
     "nome": "Molho de tomate",
     "tipo": "preparo",
     "situacao": "drift"
    },
    {
     "nome": "Espaguete alho e óleo",
     "tipo": "prato",
     "situacao": "risco"
    }
   ],
   "furos": [
    {
     "insumo": "Alcaparra",
     "motivo": "custo zerado no cadastro",
     "pratos": [
      "Salmão com molho de alcaparras"
     ]
    },
    {
     "insumo": "Rúcula",
     "motivo": "sem cotação",
     "pratos": [
      "Salada de rúcula com parmesão"
     ]
    }
   ],
   "pendencias": [
    {
     "quem": "Cozinha",
     "item": "Sopa de legumes",
     "precisa": "ficha técnica com gramaturas",
     "porque": "prato à venda sem custo conhecido (CMV desconhecido)",
     "prioridade": "alta",
     "terceiro": true
    },
    {
     "quem": "Suprimentos",
     "item": "Alcaparra",
     "precisa": "corrigir o custo zerado no cadastro",
     "porque": "1 prato à venda com custo subestimado: Salmão com molho de alcaparras",
     "prioridade": "alta",
     "terceiro": true
    },
    {
     "quem": "Suprimentos",
     "item": "Rúcula",
     "precisa": "cotar e cadastrar o preço de compra",
     "porque": "1 prato à venda com custo subestimado: Salada de rúcula com parmesão",
     "prioridade": "alta",
     "terceiro": true
    },
    {
     "quem": "Custos (nós)",
     "item": "Bolo de chocolate com calda",
     "precisa": "revisar as linhas da ficha (preparos conferem)",
     "porque": "custo registrado difere em R$ 1,30 por porção",
     "prioridade": "alta",
     "terceiro": false
    },
    {
     "quem": "Custos (nós)",
     "item": "Molho de tomate",
     "precisa": "trocar o valor digitado pelo cálculo a partir do preço de compra",
     "porque": "causa raiz de 2 pratos: Espaguete ao sugo R$ 0,48/porção; Berinjela à parmegiana R$ 0,48/porção",
     "prioridade": "alta",
     "terceiro": false
    },
    {
     "quem": "Custos (nós)",
     "item": "Espaguete alho e óleo",
     "precisa": "amarrar ao cálculo vivo",
     "porque": "bate hoje, mas é número digitado: descola no próximo reajuste",
     "prioridade": "baixa",
     "terceiro": false
    }
   ]
  },
  "erroFabricado": {
   "aoCentavo": 4,
   "total": 11,
   "camadas": [
    {
     "numero": 1,
     "nome": "Cobertura",
     "pergunta": "Todo prato à venda tem ficha técnica?",
     "ok": 10,
     "total": 11
    },
    {
     "numero": 2,
     "nome": "Prato ao centavo",
     "pergunta": "O custo recalculado do zero bate com o registrado?",
     "ok": 6,
     "total": 10
    },
    {
     "numero": 3,
     "nome": "Preparos",
     "pergunta": "O custo por kg/L de cada preparo bate com o registrado?",
     "ok": 7,
     "total": 8
    },
    {
     "numero": 4,
     "nome": "Caça-drift",
     "pergunta": "Todo custo registrado é calculado (nenhum digitado)?",
     "ok": 16,
     "total": 18
    },
    {
     "numero": 5,
     "nome": "Furos",
     "pergunta": "Todo insumo usado tem cotação e custo maior que zero?",
     "ok": 8,
     "total": 10
    }
   ],
   "pratos": [
    {
     "id": "D01",
     "nome": "Risoto de cogumelos",
     "categoria": "Principais",
     "preco": 68.0,
     "status": "diverge",
     "registrado": 14.24,
     "recalculado": 14.218487499999998,
     "origem": "formula",
     "causa": "preparos conferem; a diferença está nas linhas da própria ficha",
     "preparosDivergentes": [],
     "furos": [],
     "arvore": {
      "nome": "Risoto de cogumelos",
      "tipo": "prato",
      "qtd": 1,
      "un": "porção",
      "custo": 14.2185,
      "furo": false,
      "filhos": [
       {
        "nome": "Base de risoto",
        "tipo": "preparo",
        "qtd": 250.0,
        "un": "g",
        "custo": 4.8972,
        "furo": false,
        "filhos": [
         {
          "nome": "Arroz arbóreo",
          "tipo": "insumo",
          "qtd": 104.167,
          "un": "g",
          "custo": 3.3333,
          "furo": false,
          "filhos": []
         },
         {
          "nome": "Cebola",
          "tipo": "insumo",
          "qtd": 15.625,
          "un": "g",
          "custo": 0.0938,
          "furo": false,
          "filhos": []
         },
         {
          "nome": "Manteiga",
          "tipo": "insumo",
          "qtd": 5.208,
          "un": "g",
          "custo": 0.2292,
          "furo": false,
          "filhos": []
         },
         {
          "nome": "Vinho branco seco",
          "tipo": "insumo",
          "qtd": 20.833,
          "un": "ml",
          "custo": 1.0,
          "furo": false,
          "filhos": []
         },
         {
          "nome": "Caldo de legumes",
          "tipo": "preparo",
          "qtd": 156.25,
          "un": "ml",
          "custo": 0.2409,
          "furo": false,
          "filhos": [
           {
            "nome": "Cebola",
            "tipo": "insumo",
            "qtd": 15.625,
            "un": "g",
            "custo": 0.0938,
            "furo": false,
            "filhos": []
           },
           {
            "nome": "Cenoura",
            "tipo": "insumo",
            "qtd": 15.625,
            "un": "g",
            "custo": 0.075,
            "furo": false,
            "filhos": []
           },
           {
            "nome": "Salsão",
            "tipo": "insumo",
            "qtd": 7.812,
            "un": "g",
            "custo": 0.0703,
            "furo": false,
            "filhos": []
           },
           {
            "nome": "Sal",
            "tipo": "insumo",
            "qtd": 0.781,
            "un": "g",
            "custo": 0.0019,
            "furo": false,
            "filhos": []
           }
          ]
         }
        ]
       },
       {
        "nome": "Cogumelo fresco",
        "tipo": "insumo",
        "qtd": 120.0,
        "un": "g",
        "custo": 5.76,
        "furo": false,
        "filhos": []
       },
       {
        "nome": "Queijo parmesão",
        "tipo": "insumo",
        "qtd": 30.0,
        "un": "g",
        "custo": 2.67,
        "furo": false,
        "filhos": []
       },
       {
        "nome": "Manteiga",
        "tipo": "insumo",
        "qtd": 15.0,
        "un": "g",
        "custo": 0.66,
        "furo": false,
        "filhos": []
       },
       {
        "nome": "Caldo de legumes",
        "tipo": "preparo",
        "qtd": 150.0,
        "un": "ml",
        "custo": 0.2313,
        "furo": false,
        "filhos": [
         {
          "nome": "Cebola",
          "tipo": "insumo",
          "qtd": 15.0,
          "un": "g",
          "custo": 0.09,
          "furo": false,
          "filhos": []
         },
         {
          "nome": "Cenoura",
          "tipo": "insumo",
          "qtd": 15.0,
          "un": "g",
          "custo": 0.072,
          "furo": false,
          "filhos": []
         },
         {
          "nome": "Salsão",
          "tipo": "insumo",
          "qtd": 7.5,
          "un": "g",
          "custo": 0.0675,
          "furo": false,
          "filhos": []
         },
         {
          "nome": "Sal",
          "tipo": "insumo",
          "qtd": 0.75,
          "un": "g",
          "custo": 0.0018,
          "furo": false,
          "filhos": []
         }
        ]
       }
      ]
     }
    },
    {
     "id": "D02",
     "nome": "Frango grelhado com purê",
     "categoria": "Principais",
     "preco": 54.0,
     "status": "bate",
     "registrado": 8.08,
     "recalculado": 8.07684,
     "origem": "formula",
     "causa": "",
     "preparosDivergentes": [],
     "furos": [],
     "arvore": {
      "nome": "Frango grelhado com purê",
      "tipo": "prato",
      "qtd": 1,
      "un": "porção",
      "custo": 8.0768,
      "furo": false,
      "filhos": [
       {
        "nome": "Frango grelhado (porcionado)",
        "tipo": "preparo",
        "qtd": 180.0,
        "un": "g",
        "custo": 5.681,
        "furo": false,
        "filhos": [
         {
          "nome": "Peito de frango",
          "tipo": "insumo",
          "qtd": 250.0,
          "un": "g",
          "custo": 5.25,
          "furo": false,
          "filhos": []
         },
         {
          "nome": "Azeite",
          "tipo": "insumo",
          "qtd": 5.0,
          "un": "ml",
          "custo": 0.38,
          "furo": false,
          "filhos": []
         },
         {
          "nome": "Sal",
          "tipo": "insumo",
          "qtd": 2.5,
          "un": "g",
          "custo": 0.006,
          "furo": false,
          "filhos": []
         },
         {
          "nome": "Pimenta-do-reino",
          "tipo": "insumo",
          "qtd": 0.5,
          "un": "g",
          "custo": 0.045,
          "furo": false,
          "filhos": []
         }
        ]
       },
       {
        "nome": "Purê de batata",
        "tipo": "preparo",
        "qtd": 200.0,
        "un": "g",
        "custo": 2.0158,
        "furo": false,
        "filhos": [
         {
          "nome": "Batata",
          "tipo": "insumo",
          "qtd": 200.0,
          "un": "g",
          "custo": 1.1,
          "furo": false,
          "filhos": []
         },
         {
          "nome": "Manteiga",
          "tipo": "insumo",
          "qtd": 16.0,
          "un": "g",
          "custo": 0.704,
          "furo": false,
          "filhos": []
         },
         {
          "nome": "Leite integral",
          "tipo": "insumo",
          "qtd": 40.0,
          "un": "ml",
          "custo": 0.208,
          "furo": false,
          "filhos": []
         },
         {
          "nome": "Sal",
          "tipo": "insumo",
          "qtd": 1.6,
          "un": "g",
          "custo": 0.0038,
          "furo": false,
          "filhos": []
         }
        ]
       },
       {
        "nome": "Azeite",
        "tipo": "insumo",
        "qtd": 5.0,
        "un": "ml",
        "custo": 0.38,
        "furo": false,
        "filhos": []
       }
      ]
     }
    },
    {
     "id": "D03",
     "nome": "Espaguete ao sugo",
     "categoria": "Massas",
     "preco": 46.0,
     "status": "diverge",
     "registrado": 7.34,
     "recalculado": 7.82284,
     "origem": "formula",
     "causa": "vem do preparo Molho de tomate",
     "preparosDivergentes": [
      "P02"
     ],
     "furos": [],
     "arvore": {
      "nome": "Espaguete ao sugo",
      "tipo": "prato",
      "qtd": 1,
      "un": "porção",
      "custo": 7.8228,
      "furo": false,
      "filhos": [
       {
        "nome": "Espaguete seco",
        "tipo": "insumo",
        "qtd": 120.0,
        "un": "g",
        "custo": 2.376,
        "furo": false,
        "filhos": []
       },
       {
        "nome": "Molho de tomate",
        "tipo": "preparo",
        "qtd": 150.0,
        "un": "g",
        "custo": 3.7318,
        "furo": false,
        "filhos": [
         {
          "nome": "Tomate pelado (lata)",
          "tipo": "insumo",
          "qtd": 160.0,
          "un": "g",
          "custo": 3.04,
          "furo": false,
          "filhos": []
         },
         {
          "nome": "Azeite",
          "tipo": "insumo",
          "qtd": 6.0,
          "un": "ml",
          "custo": 0.456,
          "furo": false,
          "filhos": []
         },
         {
          "nome": "Alho",
          "tipo": "insumo",
          "qtd": 4.0,
          "un": "g",
          "custo": 0.112,
          "furo": false,
          "filhos": []
         },
         {
          "nome": "Cebola",
          "tipo": "insumo",
          "qtd": 20.0,
          "un": "g",
          "custo": 0.12,
          "furo": false,
          "filhos": []
         },
         {
          "nome": "Sal",
          "tipo": "insumo",
          "qtd": 1.6,
          "un": "g",
          "custo": 0.0038,
          "furo": false,
          "filhos": []
         }
        ]
       },
       {
        "nome": "Queijo parmesão",
        "tipo": "insumo",
        "qtd": 15.0,
        "un": "g",
        "custo": 1.335,
        "furo": false,
        "filhos": []
       },
       {
        "nome": "Azeite",
        "tipo": "insumo",
        "qtd": 5.0,
        "un": "ml",
        "custo": 0.38,
        "furo": false,
        "filhos": []
       }
      ]
     }
    },
    {
     "id": "D04",
     "nome": "Salmão com molho de alcaparras",
     "categoria": "Principais",
     "preco": 89.0,
     "status": "furo",
     "registrado": 18.54,
     "recalculado": 18.537901818181815,
     "origem": "formula",
     "causa": "bate ao centavo, mas usa insumo sem custo confiável",
     "preparosDivergentes": [],
     "furos": [
      {
       "insumo": "Alcaparra",
       "motivo": "custo zerado no cadastro"
      }
     ],
     "arvore": {
      "nome": "Salmão com molho de alcaparras",
      "tipo": "prato",
      "qtd": 1,
      "un": "porção",
      "custo": 18.5379,
      "furo": false,
      "filhos": [
       {
        "nome": "Salmão grelhado",
        "tipo": "preparo",
        "qtd": 160.0,
        "un": "g",
        "custo": 16.1078,
        "furo": false,
        "filhos": [
         {
          "nome": "Salmão",
          "tipo": "insumo",
          "qtd": 200.0,
          "un": "g",
          "custo": 15.8,
          "furo": false,
          "filhos": []
         },
         {
          "nome": "Azeite",
          "tipo": "insumo",
          "qtd": 4.0,
          "un": "ml",
          "custo": 0.304,
          "furo": false,
          "filhos": []
         },
         {
          "nome": "Sal",
          "tipo": "insumo",
          "qtd": 1.6,
          "un": "g",
          "custo": 0.0038,
          "furo": false,
          "filhos": []
         }
        ]
       },
       {
        "nome": "Molho de alcaparras",
        "tipo": "preparo",
        "qtd": 40.0,
        "un": "g",
        "custo": 0.9182,
        "furo": false,
        "filhos": [
         {
          "nome": "Manteiga",
          "tipo": "insumo",
          "qtd": 18.182,
          "un": "g",
          "custo": 0.8,
          "furo": false,
          "filhos": []
         },
         {
          "nome": "Alcaparra",
          "tipo": "insumo",
          "qtd": 10.909,
          "un": "g",
          "custo": 0.0,
          "furo": true,
          "filhos": []
         },
         {
          "nome": "Limão",
          "tipo": "insumo",
          "qtd": 18.182,
          "un": "g",
          "custo": 0.1182,
          "furo": false,
          "filhos": []
         }
        ]
       },
       {
        "nome": "Purê de batata",
        "tipo": "preparo",
        "qtd": 150.0,
        "un": "g",
        "custo": 1.5119,
        "furo": false,
        "filhos": [
         {
          "nome": "Batata",
          "tipo": "insumo",
          "qtd": 150.0,
          "un": "g",
          "custo": 0.825,
          "furo": false,
          "filhos": []
         },
         {
          "nome": "Manteiga",
          "tipo": "insumo",
          "qtd": 12.0,
          "un": "g",
          "custo": 0.528,
          "furo": false,
          "filhos": []
         },
         {
          "nome": "Leite integral",
          "tipo": "insumo",
          "qtd": 30.0,
          "un": "ml",
          "custo": 0.156,
          "furo": false,
          "filhos": []
         },
         {
          "nome": "Sal",
          "tipo": "insumo",
          "qtd": 1.2,
          "un": "g",
          "custo": 0.0029,
          "furo": false,
          "filhos": []
         }
        ]
       }
      ]
     }
    },
    {
     "id": "D05",
     "nome": "Salada de rúcula com parmesão",
     "categoria": "Entradas",
     "preco": 36.0,
     "status": "furo",
     "registrado": 2.67,
     "recalculado": 2.67,
     "origem": "formula",
     "causa": "bate ao centavo, mas usa insumo sem custo confiável",
     "preparosDivergentes": [],
     "furos": [
      {
       "insumo": "Rúcula",
       "motivo": "sem cotação"
      }
     ],
     "arvore": {
      "nome": "Salada de rúcula com parmesão",
      "tipo": "prato",
      "qtd": 1,
      "un": "porção",
      "custo": 2.67,
      "furo": false,
      "filhos": [
       {
        "nome": "Rúcula",
        "tipo": "insumo",
        "qtd": 80.0,
        "un": "g",
        "custo": 0.0,
        "furo": true,
        "filhos": []
       },
       {
        "nome": "Queijo parmesão",
        "tipo": "insumo",
        "qtd": 20.0,
        "un": "g",
        "custo": 1.78,
        "furo": false,
        "filhos": []
       },
       {
        "nome": "Azeite",
        "tipo": "insumo",
        "qtd": 10.0,
        "un": "ml",
        "custo": 0.76,
        "furo": false,
        "filhos": []
       },
       {
        "nome": "Limão",
        "tipo": "insumo",
        "qtd": 20.0,
        "un": "g",
        "custo": 0.13,
        "furo": false,
        "filhos": []
       }
      ]
     }
    },
    {
     "id": "D06",
     "nome": "Bolo de chocolate com calda",
     "categoria": "Sobremesas",
     "preco": 29.0,
     "status": "diverge",
     "registrado": 8.16,
     "recalculado": 9.459416666666666,
     "origem": "formula",
     "causa": "preparos conferem; a diferença está nas linhas da própria ficha",
     "preparosDivergentes": [],
     "furos": [],
     "arvore": {
      "nome": "Bolo de chocolate com calda",
      "tipo": "prato",
      "qtd": 1,
      "un": "porção",
      "custo": 9.4594,
      "furo": false,
      "filhos": [
       {
        "nome": "Farinha de trigo",
        "tipo": "insumo",
        "qtd": 60.0,
        "un": "g",
        "custo": 0.354,
        "furo": false,
        "filhos": []
       },
       {
        "nome": "Ovo",
        "tipo": "insumo",
        "qtd": 2.0,
        "un": "un",
        "custo": 2.6,
        "furo": false,
        "filhos": []
       },
       {
        "nome": "Açúcar",
        "tipo": "insumo",
        "qtd": 50.0,
        "un": "g",
        "custo": 0.245,
        "furo": false,
        "filhos": []
       },
       {
        "nome": "Manteiga",
        "tipo": "insumo",
        "qtd": 40.0,
        "un": "g",
        "custo": 1.76,
        "furo": false,
        "filhos": []
       },
       {
        "nome": "Chocolate meio amargo",
        "tipo": "insumo",
        "qtd": 40.0,
        "un": "g",
        "custo": 2.48,
        "furo": false,
        "filhos": []
       },
       {
        "nome": "Calda de chocolate",
        "tipo": "preparo",
        "qtd": 50.0,
        "un": "g",
        "custo": 2.0204,
        "furo": false,
        "filhos": [
         {
          "nome": "Chocolate meio amargo",
          "tipo": "insumo",
          "qtd": 25.0,
          "un": "g",
          "custo": 1.55,
          "furo": false,
          "filhos": []
         },
         {
          "nome": "Creme de leite",
          "tipo": "insumo",
          "qtd": 25.0,
          "un": "ml",
          "custo": 0.45,
          "furo": false,
          "filhos": []
         },
         {
          "nome": "Açúcar",
          "tipo": "insumo",
          "qtd": 4.167,
          "un": "g",
          "custo": 0.0204,
          "furo": false,
          "filhos": []
         }
        ]
       }
      ]
     }
    },
    {
     "id": "D07",
     "nome": "Berinjela à parmegiana",
     "categoria": "Principais",
     "preco": 52.0,
     "status": "diverge",
     "registrado": 10.83,
     "recalculado": 11.30884,
     "origem": "formula",
     "causa": "vem do preparo Molho de tomate",
     "preparosDivergentes": [
      "P02"
     ],
     "furos": [],
     "arvore": {
      "nome": "Berinjela à parmegiana",
      "tipo": "prato",
      "qtd": 1,
      "un": "porção",
      "custo": 11.3088,
      "furo": false,
      "filhos": [
       {
        "nome": "Berinjela",
        "tipo": "insumo",
        "qtd": 200.0,
        "un": "g",
        "custo": 1.4,
        "furo": false,
        "filhos": []
       },
       {
        "nome": "Farinha de trigo",
        "tipo": "insumo",
        "qtd": 30.0,
        "un": "g",
        "custo": 0.177,
        "furo": false,
        "filhos": []
       },
       {
        "nome": "Ovo",
        "tipo": "insumo",
        "qtd": 1.0,
        "un": "un",
        "custo": 1.3,
        "furo": false,
        "filhos": []
       },
       {
        "nome": "Molho de tomate",
        "tipo": "preparo",
        "qtd": 150.0,
        "un": "g",
        "custo": 3.7318,
        "furo": false,
        "filhos": [
         {
          "nome": "Tomate pelado (lata)",
          "tipo": "insumo",
          "qtd": 160.0,
          "un": "g",
          "custo": 3.04,
          "furo": false,
          "filhos": []
         },
         {
          "nome": "Azeite",
          "tipo": "insumo",
          "qtd": 6.0,
          "un": "ml",
          "custo": 0.456,
          "furo": false,
          "filhos": []
         },
         {
          "nome": "Alho",
          "tipo": "insumo",
          "qtd": 4.0,
          "un": "g",
          "custo": 0.112,
          "furo": false,
          "filhos": []
         },
         {
          "nome": "Cebola",
          "tipo": "insumo",
          "qtd": 20.0,
          "un": "g",
          "custo": 0.12,
          "furo": false,
          "filhos": []
         },
         {
          "nome": "Sal",
          "tipo": "insumo",
          "qtd": 1.6,
          "un": "g",
          "custo": 0.0038,
          "furo": false,
          "filhos": []
         }
        ]
       },
       {
        "nome": "Queijo parmesão",
        "tipo": "insumo",
        "qtd": 40.0,
        "un": "g",
        "custo": 3.56,
        "furo": false,
        "filhos": []
       },
       {
        "nome": "Azeite",
        "tipo": "insumo",
        "qtd": 15.0,
        "un": "ml",
        "custo": 1.14,
        "furo": false,
        "filhos": []
       }
      ]
     }
    },
    {
     "id": "D08",
     "nome": "Sopa de legumes",
     "categoria": "Entradas",
     "preco": 32.0,
     "status": "sem ficha",
     "registrado": null,
     "recalculado": null,
     "origem": null,
     "causa": "prato à venda sem ficha técnica",
     "preparosDivergentes": [],
     "furos": [],
     "arvore": null
    },
    {
     "id": "D10",
     "nome": "Creme de cogumelos",
     "categoria": "Entradas",
     "preco": 38.0,
     "status": "bate",
     "registrado": 8.93,
     "recalculado": 8.9303,
     "origem": "formula",
     "causa": "",
     "preparosDivergentes": [],
     "furos": [],
     "arvore": {
      "nome": "Creme de cogumelos",
      "tipo": "prato",
      "qtd": 1,
      "un": "porção",
      "custo": 8.9303,
      "furo": false,
      "filhos": [
       {
        "nome": "Cogumelo fresco",
        "tipo": "insumo",
        "qtd": 150.0,
        "un": "g",
        "custo": 7.2,
        "furo": false,
        "filhos": []
       },
       {
        "nome": "Caldo de legumes",
        "tipo": "preparo",
        "qtd": 250.0,
        "un": "ml",
        "custo": 0.3855,
        "furo": false,
        "filhos": [
         {
          "nome": "Cebola",
          "tipo": "insumo",
          "qtd": 25.0,
          "un": "g",
          "custo": 0.15,
          "furo": false,
          "filhos": []
         },
         {
          "nome": "Cenoura",
          "tipo": "insumo",
          "qtd": 25.0,
          "un": "g",
          "custo": 0.12,
          "furo": false,
          "filhos": []
         },
         {
          "nome": "Salsão",
          "tipo": "insumo",
          "qtd": 12.5,
          "un": "g",
          "custo": 0.1125,
          "furo": false,
          "filhos": []
         },
         {
          "nome": "Sal",
          "tipo": "insumo",
          "qtd": 1.25,
          "un": "g",
          "custo": 0.003,
          "furo": false,
          "filhos": []
         }
        ]
       },
       {
        "nome": "Creme de leite",
        "tipo": "insumo",
        "qtd": 50.0,
        "un": "ml",
        "custo": 0.9,
        "furo": false,
        "filhos": []
       },
       {
        "nome": "Manteiga",
        "tipo": "insumo",
        "qtd": 10.0,
        "un": "g",
        "custo": 0.44,
        "furo": false,
        "filhos": []
       },
       {
        "nome": "Sal",
        "tipo": "insumo",
        "qtd": 2.0,
        "un": "g",
        "custo": 0.0048,
        "furo": false,
        "filhos": []
       }
      ]
     }
    },
    {
     "id": "D11",
     "nome": "Espaguete alho e óleo",
     "categoria": "Massas",
     "preco": 42.0,
     "status": "bate",
     "registrado": 5.07,
     "recalculado": 5.0732,
     "origem": "digitado",
     "causa": "",
     "preparosDivergentes": [],
     "furos": [],
     "arvore": {
      "nome": "Espaguete alho e óleo",
      "tipo": "prato",
      "qtd": 1,
      "un": "porção",
      "custo": 5.0732,
      "furo": false,
      "filhos": [
       {
        "nome": "Espaguete seco",
        "tipo": "insumo",
        "qtd": 120.0,
        "un": "g",
        "custo": 2.376,
        "furo": false,
        "filhos": []
       },
       {
        "nome": "Alho",
        "tipo": "insumo",
        "qtd": 10.0,
        "un": "g",
        "custo": 0.28,
        "furo": false,
        "filhos": []
       },
       {
        "nome": "Azeite",
        "tipo": "insumo",
        "qtd": 20.0,
        "un": "ml",
        "custo": 1.52,
        "furo": false,
        "filhos": []
       },
       {
        "nome": "Sal",
        "tipo": "insumo",
        "qtd": 3.0,
        "un": "g",
        "custo": 0.0072,
        "furo": false,
        "filhos": []
       },
       {
        "nome": "Queijo parmesão",
        "tipo": "insumo",
        "qtd": 10.0,
        "un": "g",
        "custo": 0.89,
        "furo": false,
        "filhos": []
       }
      ]
     }
    },
    {
     "id": "D12",
     "nome": "Mousse de chocolate",
     "categoria": "Sobremesas",
     "preco": 26.0,
     "status": "bate",
     "registrado": 6.56,
     "recalculado": 6.558,
     "origem": "formula",
     "causa": "",
     "preparosDivergentes": [],
     "furos": [],
     "arvore": {
      "nome": "Mousse de chocolate",
      "tipo": "prato",
      "qtd": 1,
      "un": "porção",
      "custo": 6.558,
      "furo": false,
      "filhos": [
       {
        "nome": "Chocolate meio amargo",
        "tipo": "insumo",
        "qtd": 60.0,
        "un": "g",
        "custo": 3.72,
        "furo": false,
        "filhos": []
       },
       {
        "nome": "Creme de leite",
        "tipo": "insumo",
        "qtd": 80.0,
        "un": "ml",
        "custo": 1.44,
        "furo": false,
        "filhos": []
       },
       {
        "nome": "Açúcar",
        "tipo": "insumo",
        "qtd": 20.0,
        "un": "g",
        "custo": 0.098,
        "furo": false,
        "filhos": []
       },
       {
        "nome": "Ovo",
        "tipo": "insumo",
        "qtd": 1.0,
        "un": "un",
        "custo": 1.3,
        "furo": false,
        "filhos": []
       }
      ]
     }
    }
   ],
   "preparos": [
    {
     "id": "P01",
     "nome": "Caldo de legumes",
     "un": "L",
     "registrado": 1.54,
     "recalculado": 1.5419999999999998,
     "origem": "formula",
     "status": "bate"
    },
    {
     "id": "P02",
     "nome": "Molho de tomate",
     "un": "kg",
     "registrado": 21.68,
     "recalculado": 24.878933333333332,
     "origem": "digitado",
     "status": "diverge"
    },
    {
     "id": "P03",
     "nome": "Purê de batata",
     "un": "kg",
     "registrado": 10.08,
     "recalculado": 10.0792,
     "origem": "formula",
     "status": "bate"
    },
    {
     "id": "P04",
     "nome": "Frango grelhado (porcionado)",
     "un": "kg",
     "registrado": 31.56,
     "recalculado": 31.56111111111111,
     "origem": "formula",
     "status": "bate"
    },
    {
     "id": "P05",
     "nome": "Calda de chocolate",
     "un": "kg",
     "registrado": 40.41,
     "recalculado": 40.40833333333334,
     "origem": "formula",
     "status": "bate"
    },
    {
     "id": "P06",
     "nome": "Base de risoto",
     "un": "kg",
     "registrado": 19.59,
     "recalculado": 19.588749999999997,
     "origem": "formula",
     "status": "bate"
    },
    {
     "id": "P07",
     "nome": "Salmão grelhado",
     "un": "kg",
     "registrado": 100.67,
     "recalculado": 100.67399999999999,
     "origem": "formula",
     "status": "bate"
    },
    {
     "id": "P08",
     "nome": "Molho de alcaparras",
     "un": "kg",
     "registrado": 22.95,
     "recalculado": 22.954545454545453,
     "origem": "formula",
     "status": "bate"
    }
   ],
   "drift": [
    {
     "nome": "Molho de tomate",
     "tipo": "preparo",
     "situacao": "drift"
    },
    {
     "nome": "Espaguete alho e óleo",
     "tipo": "prato",
     "situacao": "risco"
    }
   ],
   "furos": [
    {
     "insumo": "Alcaparra",
     "motivo": "custo zerado no cadastro",
     "pratos": [
      "Salmão com molho de alcaparras"
     ]
    },
    {
     "insumo": "Rúcula",
     "motivo": "sem cotação",
     "pratos": [
      "Salada de rúcula com parmesão"
     ]
    }
   ],
   "pendencias": [
    {
     "quem": "Cozinha",
     "item": "Sopa de legumes",
     "precisa": "ficha técnica com gramaturas",
     "porque": "prato à venda sem custo conhecido (CMV desconhecido)",
     "prioridade": "alta",
     "terceiro": true
    },
    {
     "quem": "Suprimentos",
     "item": "Alcaparra",
     "precisa": "corrigir o custo zerado no cadastro",
     "porque": "1 prato à venda com custo subestimado: Salmão com molho de alcaparras",
     "prioridade": "alta",
     "terceiro": true
    },
    {
     "quem": "Suprimentos",
     "item": "Rúcula",
     "precisa": "cotar e cadastrar o preço de compra",
     "porque": "1 prato à venda com custo subestimado: Salada de rúcula com parmesão",
     "prioridade": "alta",
     "terceiro": true
    },
    {
     "quem": "Custos (nós)",
     "item": "Bolo de chocolate com calda",
     "precisa": "revisar as linhas da ficha (preparos conferem)",
     "porque": "custo registrado difere em R$ 1,30 por porção",
     "prioridade": "alta",
     "terceiro": false
    },
    {
     "quem": "Custos (nós)",
     "item": "Molho de tomate",
     "precisa": "trocar o valor digitado pelo cálculo a partir do preço de compra",
     "porque": "causa raiz de 2 pratos: Espaguete ao sugo R$ 0,48/porção; Berinjela à parmegiana R$ 0,48/porção",
     "prioridade": "alta",
     "terceiro": false
    },
    {
     "quem": "Custos (nós)",
     "item": "Risoto de cogumelos",
     "precisa": "revisar as linhas da ficha (preparos conferem)",
     "porque": "custo registrado difere em -R$ 0,02 por porção",
     "prioridade": "alta",
     "terceiro": false
    },
    {
     "quem": "Custos (nós)",
     "item": "Espaguete alho e óleo",
     "precisa": "amarrar ao cálculo vivo",
     "porque": "bate hoje, mas é número digitado: descola no próximo reajuste",
     "prioridade": "baixa",
     "terceiro": false
    }
   ]
  }
 },
 "erroFabricadoEm": "Risoto de cogumelos",
 "contraprova": [
  {
   "descricao": "Risoto de cogumelos como está",
   "esperado": "bate",
   "obtido": "bate",
   "ok": true
  },
  {
   "descricao": "Risoto de cogumelos com R$ 0,02 a mais no registrado",
   "esperado": "diverge",
   "obtido": "diverge",
   "ok": true
  },
  {
   "descricao": "Risoto de cogumelos com meio centavo a mais",
   "esperado": "bate",
   "obtido": "bate",
   "ok": true
  },
  {
   "descricao": "Risoto de cogumelos com Cogumelo fresco 10% mais caro",
   "esperado": "diverge",
   "obtido": "diverge",
   "ok": true
  },
  {
   "descricao": "Risoto de cogumelos com Cogumelo fresco sem cotação (e registrado ajustado para bater)",
   "esperado": "furo",
   "obtido": "furo",
   "ok": true
  }
 ]
};
