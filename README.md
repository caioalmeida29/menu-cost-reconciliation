# Custos Confiáveis: reconciliação do custo do cardápio em camadas

[![testes](https://github.com/caioalmeida29/menu-cost-reconciliation/actions/workflows/testes.yml/badge.svg)](https://github.com/caioalmeida29/menu-cost-reconciliation/actions/workflows/testes.yml)

Motor que recalcula do zero o custo de cada prato do cardápio, a partir do
preço de compra dos insumos, e confere esse número contra o que está escrito
nas fichas técnicas. A conferência acontece em camadas, cada uma capaz de
falhar sozinha, e o resultado é um painel com o placar "cardápio ao centavo",
a árvore de custo de cada prato e uma lista única do que falta para fechar.

**[▶ Ver demonstração ao vivo](https://caioalmeida29.github.io/menu-cost-reconciliation/app/)**
(abre no navegador, nada para instalar)

## O problema que resolve

Quem fecha preço de prato muitas vezes já tem o custo na planilha, mas
reconfere na mão porque não confia nele. E tem razão para desconfiar: o custo
sobe em cadeia (preço de compra, depois preparo com rendimento e perda, depois
prato) e qualquer elo pode estar velho. Um molho com o custo digitado meses
atrás, um insumo que perdeu a cotação e entra como zero, um prato à venda que
nunca ganhou ficha. Nenhum desses aparece como erro: a planilha soma, fecha e
mostra um número com cara de certo.

A ferramenta troca o "acho que está certo" por um placar verificável: quantos
pratos à venda têm o custo confirmado ao centavo por uma fonte independente, e,
para os que não têm, por quê e quem destrava.

![Painel de reconciliação](docs/screenshots/painel.png)

## Como funciona

1. **Recalcula do zero.** Para cada prato à venda, o motor monta a árvore de
   custo: insumo de compra (preço da embalagem dividido pelo tamanho), preparo
   (custo do lote dividido pelo rendimento, que já carrega a perda de cocção),
   prato (soma das linhas da ficha). Preparo dentro de preparo é suportado.
2. **Confere em camadas** contra o custo registrado na planilha de fichas:

   | Camada | Pergunta |
   |---|---|
   | 1. Cobertura | Todo prato à venda tem ficha técnica? |
   | 2. Prato ao centavo | O custo recalculado bate com o registrado (tolerância de R$ 0,01)? |
   | 3. Preparos | O custo por kg ou L de cada preparo bate com o registrado? |
   | 4. Caça-drift | Algum custo está digitado em vez de calculado? |
   | 5. Furos | Algum insumo usado está sem cotação ou com custo zero? |

3. **Aponta a causa raiz.** Quando um prato diverge, o motor procura na árvore
   um preparo que também diverge. Se achar, a causa é o preparo (e consertá-lo
   resolve todos os pratos que usam ele). Se não achar, a diferença está nas
   linhas da própria ficha.
4. **Gera a lista única de pendências**, uma linha por causa, com quem
   destrava (suprimentos, cozinha ou o próprio time de custos), o que precisa e
   quanto isso pesa por prato.
5. **Roda a contraprova**: casos que têm que passar e erros fabricados que têm
   que ser pegos, numa cópia da base. Se o erro fabricado passar, o relatório
   não vale.

## Principais funcionalidades

- Placar "cardápio ao centavo X/Y", contando só pratos à venda (prato fora de
  venda sem ficha não é pendência).
- Árvore de custo de cada prato, com a fração de cada preparo que a porção
  consome e o furo destacado no insumo exato.
- Divergência com causa raiz: um molho com custo digitado velho aparece como
  uma pendência só, com o impacto nos dois pratos que usam ele.
- Furo separado de erro: insumo sem cotação ou zerado não é erro de conta, é
  custo que ainda não existe. A conta fecha, o custo não.
- Caça-drift: valor digitado que já descolou é drift; valor digitado que bate
  hoje é risco, porque descola no próximo reajuste.
- Lista única de pendências, ordenada por prioridade e com terceiros primeiro.
- Contraprova embutida, também visível no painel (aba "Com erro fabricado").
- Nada é corrigido automaticamente. O motor aponta; o conserto é na fonte.

## Experimente (sem instalar nada)

- **Online:** [demonstração ao vivo](https://caioalmeida29.github.io/menu-cost-reconciliation/app/).
- **Local:** clone o repositório e abra `app/index.html` no navegador (dois
  cliques no arquivo; funciona offline).

Toque num prato para ver a árvore. A aba "Com erro fabricado" mostra o mesmo
painel com R$ 0,02 plantados num prato que batia: o placar cai e o prato
aparece como divergente.

## Mais telas

**Divergência com causa raiz no preparo:**

![Prato divergente](docs/screenshots/arvore-diverge.png)

**Prato que bate ao centavo, mas tem furo (o insumo zerado entra como R$ 0,00 dos dois lados):**

![Prato com furo](docs/screenshots/arvore-furo.png)

**Lista única de pendências, furos e caça-drift:**

![Pendências](docs/screenshots/pendencias.png)

**Contraprova e erro fabricado:**

![Erro fabricado](docs/screenshots/erro-fabricado.png)

![Contraprova](docs/screenshots/contraprova.png)

**No celular:**

<img src="docs/screenshots/mobile.png" width="320" alt="Versão mobile">

## Para quem quiser aprofundar

O motor é Python puro (3.10+), sem dependências:

```bash
PYTHONPATH=src python -m custos                    # relatório de reconciliação
PYTHONPATH=src python -m custos --prato D04        # árvore de custo de um prato
PYTHONPATH=src python -m custos --contraprova      # a checagem consegue falhar?
PYTHONPATH=src python -m custos --exportar-app app/data.js   # regenera o painel
PYTHONPATH=src python -m unittest discover -s tests -v       # 26 testes
```

Trecho da saída do relatório:

```
Cardápio ao centavo: 5/11 pratos à venda

Camadas de verificação:
  !! 1. Cobertura         10/11  Todo prato à venda tem ficha técnica?
  !! 2. Prato ao centavo   7/10  O custo recalculado do zero bate com o registrado?
  !! 3. Preparos           7/8   O custo por kg/L de cada preparo bate com o registrado?
  !! 4. Caça-drift        16/18  Todo custo registrado é calculado (nenhum digitado)?
  !! 5. Furos              8/10  Todo insumo usado tem cotação e custo maior que zero?

Lista única de pendências (6):
  1. [alta] Cozinha: Sopa de legumes: ficha técnica com gramaturas
  2. [alta] Suprimentos: Alcaparra: corrigir o custo zerado no cadastro
  3. [alta] Suprimentos: Rúcula: cotar e cadastrar o preço de compra
  4. [alta] Custos (nós): Bolo de chocolate com calda: revisar as linhas da ficha (preparos conferem)
  5. [alta] Custos (nós): Molho de tomate: trocar o valor digitado pelo cálculo a partir do preço de compra
       causa raiz de 2 pratos: Espaguete ao sugo R$ 0,48/porção; Berinjela à parmegiana R$ 0,48/porção
  6. [baixa] Custos (nós): Espaguete alho e óleo: amarrar ao cálculo vivo
```

O relatório sai com código 2 quando há pendência que impede um prato de fechar,
o que permite usar a CLI como trava numa rotina agendada.

Os testes cobrem a matemática da árvore (rendimento com perda, preparo dentro
de preparo, unidade incompatível sem conversão adivinhada, ciclo entre
preparos), cada camada sobre a base fictícia, a lista única (mesmo insumo em
vários pratos vira uma pendência) e a contraprova, incluindo um verificador
"cego" que sempre diz que bate e tem que ser denunciado. O racional de cada
decisão está em [`docs/design.md`](docs/design.md).

No Windows PowerShell, use `$env:PYTHONPATH="src"` antes dos comandos.

```
menu-cost-reconciliation/
├─ app/                            ← o painel (abra index.html)
├─ src/custos/
│  ├─ units.py                     ← conversão para g, ml ou un
│  ├─ model.py                     ← insumo, preparo, ficha, cardápio, registro
│  ├─ loader.py                    ← CSV → modelo
│  ├─ arvore.py                    ← custo em árvore, recalculado do zero
│  ├─ camadas.py                   ← as 5 camadas e a causa raiz
│  ├─ pendencias.py                ← lista única de pendências
│  ├─ contraprova.py               ← casos que têm que passar e falhar
│  ├─ report.py, exportar.py, cli.py
├─ data/                           ← CSVs fictícios (insumos, preparos, fichas, cardápio, custos registrados)
├─ tests/                          ← unittest (stdlib), 26 testes
└─ docs/                           ← design.md e screenshots
```

Projeto irmão: [cmv-base-1g](https://github.com/caioalmeida29/cmv-base-1g),
que padroniza as fichas para base de 1 grama sem mudar o custo de nenhum
prato. Aquele arruma a unidade; este confere se o número é verdadeiro.

## Nota

Reconstrução demonstrativa, com dados 100% fictícios, de um trabalho
profissional real de reconciliação de custos de cardápio em uma rede de
restaurantes. No trabalho original, as camadas rodavam sobre as planilhas de
fichas técnicas do grupo, com centenas de insumos e preparos, até o
cardápio inteiro fechar ao centavo; os furos e dependências de
outras áreas foram para uma lista única aberta, e cada conserto foi feito na
fonte. Aqui a lógica está isolada em Python para ser fácil de rodar e
conferir.
