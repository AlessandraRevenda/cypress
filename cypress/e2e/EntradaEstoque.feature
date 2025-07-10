#language: pt

#RevendaMais

Funcionalidade: Tela de Entrada de Estoque
Como cliente da RevendaMais
Quero visualizar os produtos em estoque 
Para controlar a entrada dos produtos da minha loja

Contexto:
Dado que eu acessei a página home
E os componentes da página foram exibidos corretamente
Quando eu clico no icone menu
Então deverei visualizar o icone estoque

Cenário: Visualizar as funcionalidades do estoque
Dado que eu clico no icone estoque
Então deverei visualizar todas as funcionalidades do estoque

Cenário: Visualizar a ficha de entrada do estoque
Dado que eu clico no icone estoque
E digito no campo pesuisável estoque
E clico em entrada de estoque
Então deverei visualizar uma ficha de inclusão de entrada

Cenário: Preencher a ficha de entrada do estoque
Dado que eu clico no icone estoque
E clico em entrada de estoque
E visualizei uma ficha de inclusão de entrada
Quando eu preencher as informações de entrada corretamente
E clicar em salvar
# Então deverei visualizar uma mensagem 'Dados de entrada alterados com sucesso'

