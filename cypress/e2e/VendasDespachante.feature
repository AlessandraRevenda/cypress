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



Cenário: Validar visualização da listagem dos Veículos Vendidos
Dado que cliquei em Situação
E selecionei 'Vendido'
Então eu deverei visualizar toda a listagem de veículos


Cenário: Validar visualização da listagem de Despachantes
Dado que cliquei no ícone menu
E digitei no campo pesquisável Despachante
E cliquei em Controle Despachante
Então eu deverei visualizar toda a listagem de controle de Despachante


Cenário: Validar visualização de veículos vendidos por Despachantes
Dado que cliquei no ícone menu
E digitei no campo pesquisável Despachante
E cliquei em Controle Despachante
E eu deverei visualizar toda a listagem de controle de Despachante
Quando eu clico em ações 
E seleciono visualizar
Então deverei visualizar a ficha de venda do veículo



Cenário: Validar alteração da ficha de veiculos vendidos por Despachantes
Dado que cliquei no ícone menu
E digitei no campo pesquisável Despachante
E cliquei em Controle Despachante
E eu deverei visualizar toda a listagem de controle de Despachante
Quando eu clico em ações 
E clico em  alterar
E eu altero 
E salvo 
Então a alteração é realizada com sucesso


Cenário: Validar o Protocolo de Entrega Despachante
Dado que cliquei no ícone menu
E digitei no campo pesquisável Despachante
E cliquei em Controle Despachante
E eu deverei visualizar toda a listagem de controle de Despachante
Quando eu clico em ações 
E seleciono Protocolo de Entrega Despachante
Então deverei visualizar a ficha de Protocolo de Entrega Despachante



Cenário: Validar a visualização do Recibo Pagamento Despachante
Dado que cliquei no ícone menu
E digitei no campo pesquisável Despachante
E cliquei em Controle Despachante
E eu deverei visualizar toda a listagem de controle de Despachante
Quando eu clico em ações 
E seleciono Recibo Pagamento Despachante
Então deverei visualizar o Recibo Pagamento Despachante


Cenário: Validar a visualização dos Logs 
Dado que cliquei no ícone menu
E digitei no campo pesquisável Despachante
E cliquei em Controle Despachante
E eu deverei visualizar toda a listagem de controle de Despachante
Quando eu clico em ações 
E seleciono Visualizar Logs 
Então deverei Visualizar os Logs atualizados 