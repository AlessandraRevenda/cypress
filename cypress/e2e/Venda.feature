#language: pt

#RevendaMais

Funcionalidade: Tela de Venda de Veículos
Como cliente da RevendaMais
Quero visualizar os veículos a venda na minha loja
Para realizar as transações de venda

Contexto:
Dado que eu acessei a página home
E os componentes da página devem ser exibidos corretamente
Quando eu clico no ícone veículos
Então a página de veículos é carregada

Cenário: Validar visualização da listagem dos Veículos
Então eu deverei visualizar toda a listagem de veículos

Cenário: Validar a Venda de um Veículo
Dado que cliquei em Situação
E selecionei 'Pre-venda'
E que cliquei em ações
E cliquei em  'Liberar Pre-Venda'
Quando abrir o modal de confirmação 
E eu clicar em 'SIM'
Então o modal deverá sumir