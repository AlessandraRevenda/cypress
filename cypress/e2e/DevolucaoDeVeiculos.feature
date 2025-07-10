#language: pt

#RevendaMais

Funcionalidade: Devolução de Veículos
Como cliente da RevendaMais
Quero visualizar os veículos a vendidos e transferidos
Para realizar a devolução para o estoque

Contexto:
Dado que eu acessei a página home
E os componentes da página devem ser exibidos corretamente
Quando eu clico no ícone veículos
Então a página de veículos é carregada

Cenário: Visualizar a listagem dos Veículos
Então eu deverei visualizar toda a listagem de veículos

Cenário: Filtrar os Veículos Vendidos
Dado que cliquei em Veículos
E cliquei em Empresas 
E seleciono 'Loja Car Exclusive'
E clico em Situação
E seleciono 'Vendido'
Então a listagem dos veículos vendidos deverá ser carregada 


Cenário: Realizar a Devolução de um dos Veículos Vendidos
Dado que cliquei em Veículos
E cliquei em Empresas 
E seleciono 'Loja Car Exclusive'
E clico em Situação
E seleciono 'Vendido'
E a listagem dos veículos vendidos deverá ser carregada 
Quando eu clico em ações 
E seleciono 'Estornar venda'
E deverá abrir um modal de confirmação 'Tem certeza?'
E eu clico em 'sim'
Então a venda é estornada

# Cenário: Realizar a Transferencia de um Veículo
# Dado que cliquei em Veículos
# E cliquei em Empresas 
# E seleciono 'Loja Car Exclusive'
# E clico em Situação
# E seleciono Transferido
# E a listagem dos veículos vendidos deverá ser carregada 
# Quando eu clico em ações 
# E seleciono 'Estornar transferencia'
# Então a transferencia é estornada

# # Cenário: Filtrar os Veículos Transferidos
# # Dado que cliquei em Veículos
# # E cliquei em Empresas 
# # E seleciono 'Loja Car Exclusive'
# # E clico em Situação
# # E seleciono 'Transferido'
# # Então a listagem dos veículos Transferidos deverá ser carregada

# # Cenário: Realizar a Devolução de um Veículo Transferido
# # Dado que cliquei em Veículos
# # E cliquei em Empresas 
# # E seleciono 'Loja Car Exclusive'
# # E clico em Situação
# # E seleciono Transferido
# # E a listagem dos veículos vendidos deverá ser carregada 
# # Quando eu clico em ações 
# # E seleciono 'Estornar transferencia'
# # Então a transferencia é estornada

