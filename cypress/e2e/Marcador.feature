#language: pt

#RevendaMais

# Esses cenários cobrem os principais funções do marcador do sistema.
# com a exibição de componentes, mostrando informações detalhadas.

Funcionalidade: Marcador
Como cliente da RevendaMais
Quero utilizar o marcador das páginas
Para marcar minhas ações no sistema

Contexto:
Dado que eu acessei a página home
E os componentes da página devem ser exibidos corretamente
Dado que eu clico no ícone veículos

Cenário: Visualizar o marcador da tela de veículos
E a página de veículos é carregada
Então é possível visualizar o item marcador na listagem dos veículos

Cenário: Criar um marcador na tela de veículos
E a página de veículos é carregada
E é possível visualizar o item marcador na listagem dos veículos
Quando eu clico em marcador
E abre um modal para inserção de um novo marcador
E eu digito 'Marc teste com Cypress'
E clico em salvar
Então clico em fechar

Cenário: Editar um marcador na tela de veículos
E a página de veículos é carregada
E é possível visualizar o item marcador na listagem dos veículos
Quando eu clico em marcador
E abre um modal para inserção de um novo marcador
E eu edito 'Marc test c/ CY'
E clico em salvar
Então clico em fechar

Cenário: Excluir um marcador na tela de veículos
E a página de veículos é carregada
E é possível visualizar o item marcador na listagem dos veículos
Quando eu clico em marcador
E abre um modal para inserção de um novo marcador
E clico em excluir
E clico em sim
Então clico em fechar

# Cenário: Visualizar o marcador da tela de Clientes
# Dado que eu clico no ícone clientes
# E a página de clientes é carregada
# Então é possível visualizar o item marcador na listagem dos clientes

# Cenário: Criar um marcador na tela de Clientes
# Dado que eu clico no ícone clientes
# E a página de clientes é carregada
# E é possível visualizar o item marcador na listagem dos clientes
# Quando que eu clico em marcador
# E abre um modal para inserção de um novo marcador
# E eu digito 'Marc teste com Cypress'
# E clico em salvar
# Então clico em fechar

# Cenário: Excluir um marcador na tela de Clientes
# Dado que eu clico no ícone clientes
# E a página de clientes é carregada
# E é possível visualizar o item marcador na listagem dos clientes
# Quando que eu clico em marcador
# E abre um modal para inserção de um novo marcador
# E clico em excluir
# E clico em sim
# Então clico em fechar

# Cenário: Editar um marcador na tela de Clientes
# Dado que eu clico no ícone clientes
# E a página de clientes é carregada
# E é possível visualizar o item marcador na listagem dos clientes
# Quando que eu clico em marcador
# E abre um modal para inserção de um novo marcador
# E eu edito 'Marc test c/ CY'
# E clico em salvar
# Então clico em fechar

# Cenário: Visualizar o marcador da tela Financeiro
# Dado que eu clico no ícone financeiro
# E a página de listagem financeira é carregada
# Então é possível visualizar o item marcador na listagem financeira

# Cenário: Criar um marcador na tela Financeiros
# Dado que eu clico no ícone financeiro
# E a página de listagem financeira é carregada
# E é possível visualizar o item marcador na listagem financeira
# Quando que eu clico em marcador
# E abre um modal para inserção de um novo marcador
# E eu digito 'Marc teste com Cypress'
# E clico em salvar
# Então clico em fechar

# Cenário: Excluir um marcador na tela Financeiro
# Dado que eu clico no ícone financeiro
# E a página de listagem financeira é carregada
# E é possível visualizar o item marcador na listagem financeira
# Quando que eu clico em marcador
# E abre um modal para inserção de um novo marcador
# E clico em excluir
# E clico em sim
# Então clico em fechar

# Cenário: Editar um marcador na tela de Financeira
# Dado que eu clico no ícone financeiro
# E a página de listagem financeira é carregada
# E é possível visualizar o item marcador na listagem financeira
# Quando que eu clico em marcador
# E abre um modal para inserção de um novo marcador
# E eu edito 'Marc test c/ CY'
# E clico em salvar
# Então clico em fechar







# Cenário: Visualizar o marcador da tela de Avaliações
# Dado que eu clico no ícone avaliações
# E a página de avaliações é carregada
# Então é possível visualizar o item marcador na listagem de avaliações

# Cenário: Criar um marcador na tela Avaliações
# Dado que eu clico no ícone avaliações
# E a página de avaliações é carregada
# E é possível visualizar o item marcador na listagem de avaliações
# Quando que eu clico em marcador
# E abre um modal para inserção de um novo marcador
# E eu digito 'Marc teste com Cypress'
# E clico em salvar
# Então clico em fechar

# Cenário: Excluir um marcador na tela Avaliações
# Dado que eu clico no ícone avaliações
# E a página de avaliações é carregada
# E é possível visualizar o item marcador na listagem de avaliações
# Quando que eu clico em marcador
# E abre um modal para inserção de um novo marcador
# E clico em excluir
# E clico em sim
# Então clico em fechar

# Cenário: Editar um marcador na tela de Financeira
# Dado que eu clico no ícone avaliações
# E a página de avaliações é carregada
# E é possível visualizar o item marcador na listagem de avaliações
# Quando que eu clico em marcador
# E abre um modal para inserção de um novo marcador
# E eu edito 'Marc test c/ CY'
# E clico em salvar
# Então clico em fechar

