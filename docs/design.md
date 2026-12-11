# Desenho: de "acho que está certo" a custo verificável

## O ponto de partida

O custo de um prato depende de uma cadeia: preço de compra do insumo, custo do
preparo (lote dividido pelo rendimento) e soma das linhas da ficha. Numa
planilha viva, cada elo pode envelhecer em silêncio. O resultado é um número
que sempre aparece, sempre soma e às vezes está errado, e por isso ninguém
confia nele sem reconferir na mão.

A meta não é um custo novo. É um custo que se pode provar.

## As decisões (onde mora o cuidado)

**Recalcular do zero, por um caminho independente.** O motor não lê o custo
da planilha para montar o custo. Ele parte do preço de compra e sobe a árvore.
Só depois compara com o registrado. Se o recálculo usasse os totais da própria
planilha, ele concordaria com ela por construção.

**Tolerância de um centavo.** A conferência é ao centavo, não "mais ou menos".
Meio centavo de arredondamento passa; dois centavos são divergência. A
contraprova testa os dois lados da fronteira.

**Reconciliação não é auditoria.** Bater ao centavo prova que duas contas
concordam, não que a ficha está certa. Um insumo com custo zero entra como
R$ 0,00 nos dois lados e a conta fecha bonita. Por isso a camada 5 existe e um
prato com furo nunca conta como "ao centavo", mesmo batendo. Da mesma forma,
gramatura errada na ficha não aparece em nenhuma camada: isso é trabalho de
gente (cozinha) e vai para a lista, não para o algoritmo.

**Furo não é erro.** Insumo sem cotação ou com custo zerado não é uma conta
errada, é um custo que ainda não existe. O relatório separa os dois de
propósito: o tom muda a conversa com quem vai destravar, e a ação também
(furo vai para suprimentos cotar; erro de ficha fica com o time de custos).

**Causa raiz antes de sintoma.** Quando dois pratos divergem pelo mesmo
motivo, o motor procura o preparo culpado na árvore. Se o molho de tomate está
com custo digitado velho, a pendência é o molho, uma vez só, com o impacto nos
dois pratos. Consertar o molho na fonte fecha os dois (há um teste para isso).
Digitar o custo "certo" em cada prato faria o placar subir e esconderia o
problema até o próximo reajuste.

**Nada é corrigido automaticamente.** O motor lê, compara e aponta. Ele nunca
escreve na base. Os testes garantem que reconciliar e rodar a contraprova não
alteram nenhum valor.

**Digitado que bate ainda é pendência.** Um custo digitado que coincide com o
cálculo hoje é um risco, não um acerto: no próximo reajuste ele descola. Ele
não derruba o placar (o prato está certo hoje), mas entra na lista com
prioridade baixa.

**Status de venda entra na conta.** O denominador é o cardápio à venda. Prato
fora de venda sem ficha não é pendência; prato à venda sem ficha é, e é
prioridade alta, porque o CMV dele é desconhecido.

**Unidade incompatível é erro explícito.** Ovo comprado por unidade e usado
"em gramas" não tem conversão segura. O motor recusa em vez de adivinhar um
peso médio. Ciclo entre preparos (um depende do outro que depende do
primeiro) também é recusado.

## Contraprova: toda checagem precisa conseguir falhar

Um verificador que responde "0 diferenças" sempre não prova nada. A
contraprova roda, numa cópia da base:

| Caso | Tem que dar |
|---|---|
| Um prato limpo, como está | bate |
| O mesmo prato com R$ 0,02 a mais no registrado | diverge |
| O mesmo prato com meio centavo a mais | bate |
| O insumo mais caro do prato 10% mais caro | diverge |
| O insumo mais caro sem cotação, com o registrado ajustado para bater | furo |

Os testes também trocam a função de comparação por uma "cega" (sempre bate) e
por uma "paranoica" (só aceita igualdade exata). Nos dois casos a contraprova
tem que denunciar: a cega deixa passar o erro fabricado; a paranoica não
encontra nenhum prato limpo e a contraprova se recusa a aprovar.

## Lista única em vez de perguntas avulsas

Tudo o que depende de outra área vai para uma lista só, com quem destrava, o
que precisa e por que importa em reais por prato. Um insumo sem cotação usado
em três pratos é uma linha, não três mensagens. A ordem é prioridade e, dentro
dela, terceiros primeiro, porque é o que mais demora para voltar.

## O painel só mostra

O painel estático não recalcula nada. Os números saem do motor Python
(`python -m custos --exportar-app app/data.js`) em dois cenários: a base como
está e a base com um erro plantado. Assim existe uma única implementação da
regra, coberta por testes, e o painel nunca discorda do relatório.
