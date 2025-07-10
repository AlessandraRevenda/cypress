#language: pt

#RevendaMais

Funcionalidade: Compra de Veículos
Como cliente da RevendaMais
Quero visualizar os veículos cadastrados
Para realizar a compra

Contexto:
Dado que eu acessei a página home
E os componentes da página devem ser exibidos corretamente
Quando eu clico no ícone veículos
Então a página de veículos é carregada

Cenário: Visualizar a listagem dos Veículos
Então eu deverei visualizar toda a listagem de veículos

Cenário: Filtrar os Veículos Cadastrados
Dado que cliquei em Veículos
E cliquei em Empresas 
E seleciono 'Loja Car Exclusive'
E clico em Situação
E seleciono 'Cadastrado'
Então a listagem dos veículos cadastrados deverá ser carregada 


Cenário: Visualizar nota fiscal da compra de um Veículo cadastrado
Dado que cliquei em Veículos
E cliquei em Empresas 
E seleciono 'Loja Car Exclusive'
E clico em Situação
E seleciono 'Cadastrado'
E a listagem dos veículos cadastrados deverá ser carregada 
Quando eu clico em ações 
E seleciono Gerar nota fiscal
E deverá abrir um modal de confirmação Preencher nota fiscal
E eu seleciono compra
E clico em preencher
Então abrirá uma nota fiscal de compra


Cenário: Realizar a compra de um Veículo cadastrado preenchendo a nota fiscal
Dado que cliquei em Veículos
E cliquei em Empresas 
E seleciono 'Loja Car Exclusive'
E clico em Situação
E seleciono 'Cadastrado'
E a listagem dos veículos cadastrados deverá ser carregada 
Quando eu clico em ações 
E seleciono Gerar nota fiscal
E deverá abrir um modal de confirmação Preencher nota fiscal
E eu seleciono compra
E clico em preencher
E abrirá uma nota fiscal de compra
E eu preencho as informações corretamente
E clico em salvar e transferir
# Então a compra é efetuada




# Cenário: Realizar a Devolução de um  os Veículo Transferido
# Dado que cliquei em Veículos
# E cliquei em Empresas 
# E seleciono 'Loja Car Exclusive'
# E clico em Situação
# E seleciono Transferido
# E a listagem dos veículos vendidos deverá ser carregada 
# Quando eu clico em ações 
# E seleciono 'Estornar transferencia'
# Então a transferencia é estornada