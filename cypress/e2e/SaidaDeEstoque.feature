#language: pt

#RevendaMais

Funcionalidade: Tela de Entrada de Saída de Estoque
Como cliente da RevendaMais
Quero visualizar os produtos que saíram do estoque 
Para controlar a saída dos produtos da minha loja

Contexto:
Dado que eu acessei a página home
E os componentes da página foram exibidos corretamente
Quando eu clico no icone menu
Então deverei visualizar o icone estoque

Cenário: Visualizar as funcionalidades do estoque
Dado que eu clico no icone estoque
Então deverei visualizar todas as funcionalidades do estoque

Cenário: Visualizar a ficha de saída do estoque
Dado que eu clico no icone estoque
E clico em saída de estoque
Então deverei visualizar um campo de inclusão de nome do veículo

Cenário: Preencher a ficha de saída do saída
Dado que eu clico no icone estoque
E clico em saída de estoque
E visualizei uma ficha de inclusão de saída
Quando eu preencher as informações de saída corretamente
E clicar em salvar
# Então deverei visualizar uma mensagem 'Dados de entrada alterados com sucesso'

