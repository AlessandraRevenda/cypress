#language: pt

#RevendaMais

# Esses cenários cobrem as principais funcionalidades do CRM.
# com a exibição de componentes, mostrando informações detalhadas.

Funcionalidade: CRM
Como usuário do sistema RevendaMais
Quero acessar a funcionalidade CRM 
Para que eu possa acompanhar as demandas dos clientes 

Contexto: 
Dado que eu acessei a página home
Então os componentes da página devem ser exibidos corretamente

Cenário: Acessar o CRM
Dado que eu clico no ícone CRM
Então a página é carregada com a listagem do CRM

Cenário: Incluir um cliente no CRM
Dado que eu clico no ícone CRM
E a página é carregada com a listagem do CRM
Quando eu clico em Incluir
E abre um modal para inserção de informações
#Quando eu preencho as informações 
E clico em salvar
Então a inclusão foi realizada com sucesso

# Cenário: Excluir um cliente no CRM
# Dado que eu clico no ícone CRM
# E a página é carregada com a listagem do CRM
# Quando clico no cliente 'Teste com Cypress'
# E abre um modal com informações do cliente
# # E clico em ações
# Quando clico em remover
# E clico em sim
# Então então o cliente é removido com sucesso

