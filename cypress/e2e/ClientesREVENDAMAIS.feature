#language: pt

#RevendaMais

# Esses cenários cobrem as principais funcionalidades da página clientes.
# com a exibição de componentes, mostrando informações detalhadas.

Funcionalidade: Página de Clientes
Como usuário do sistema RevendaMais
Eu quero ver os componentes da página home corretamente
Para que eu possa ter uma visão geral do meu dashboard

Contexto: 
Dado que eu acessei a página home
Então os componentes da página devem ser exibidos corretamente

Cenário: Validar a funcionalidade Clientes
Quando eu clico no ícone Clientes
Então eu deverei visualizar toda a listagem Clientes

Cenário: Validar a seleção de um  Cliente
Dado eu clico no ícone Clientes
Quando eu clico no cliente Teste Automatizado Da Silva Cypress
Então eu deverei visualizar um modal contendo suas informações

Cenário: Validar a pesquisa por um  Cliente
Dado eu clico no ícone Clientes
E digito no campo pesquisável 'Teste Automatizado Da Silva Cypress'
Quando eu clicar em buscar 
Então eu deverei visualizar a informação referente a pesquisa selecionada 

Cenário: Validar a visibilidade do formulário inclusão de um novo Cliente
Dado eu clico no ícone Clientes
E clico no botão Novo
Então eu deverei visualizar uma ficha para inclusão de novos clientes

Cenário: Validar o cadastro de um novo cliente
Dado eu clico no ícone Clientes
E clico no botão Novo
E eu deverei visualizar uma ficha para inclusão de novos clientes
Então deverei preencher todas as informações corretamente