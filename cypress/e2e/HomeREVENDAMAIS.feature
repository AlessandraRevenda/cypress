#language: pt

#RevendaMais

# Esses cenários cobrem as principais funcionalidades da página home.
# com a exibição de componentes, mostrando informações detalhadas.

Funcionalidade: Página Home
Como usuário do sistema RevendaMais
Eu quero ver os componentes da página home corretamente
Para que eu possa ter uma visão geral do meu dashboard

Contexto: 
Dado que eu acessei a página home
Então os componentes da página devem ser exibidos corretamente


Cenário: Validar a funcionalidade Aniversariantes do mês
Quando eu clico no ícone Aniversariantes do mês
#  # Então eu deverei visualizar toda a listagem de aniversariantes do mês


Cenário: Validar os ícones do menu
Dado que eu cliquei no menu
Então deverei visualizar uma aba lateral a esquerda

# Cenário: Validar Agenda Compromisso
# Dado que eu cliquei no menu
# Quando que eu cliquei na agenda compromisso
# Então deverá abrir uma aba para inserções de dados


# Cenário: Validar Agenda Telefônica
# Dado que eu cliquei no menu
# Quando que eu cliquei na agenda telefônica
# Então deverá abrir uma aba para inserções de dados telefonicos

Cenário: Validar Chamados
Dado que eu cliquei no menu
Quando que eu cliquei em Chamados
Então deverei visualizar a listagem contendo todos os chamados

Cenário: Validar Minha Conta
Dado que eu cliquei no menu
Quando que eu cliquei em Minha Conta
Então deverei visualizar todas as minhas informações 

Cenário: Validar Página Inicial
Dado que eu cliquei no menu
Quando que eu cliquei em Página Inicial
Então deverei visualizar as informações do Assista ao vídeo

Cenário: Validar a função treinamento
Dado que eu cliquei no menu
Quando que eu cliquei em treinamento
Então deverei visualizar a listagem contendo todos os treinamento



Cenário: Validar a função  Administrativo
Dado que eu cliquei no menu
Quando que eu cliquei em Administrativo
Então deverei visualizar a listagem contendo todas as funcionalidades do Administrativo


Cenário: Validar a função Acessórios
Dado que eu cliquei no menu
E que eu cliquei em Administrativo
Quando que eu cliquei em Acessórios
Então deverei visualizar a listagem contendo todas as opções para selecionar

Cenário: Validar a função Alerta
Dado que eu cliquei no menu
E que eu cliquei em Administrativo
Quando que eu cliquei em Alerta
Então deverei visualizar as opções do status para selecionar


Cenário: Validar o Banco de Imagens
Dado que eu cliquei no menu
E que eu cliquei em Administrativo
Quando que eu cliquei em Banco de Imagens
Então deverei visualizar as opções para selecionar

Cenário: Validar a funcionalidade Banco
Dado que eu cliquei no menu
E que eu cliquei em Administrativo
Quando que eu cliquei em Banco 
Então deverei visualizar as opções para selecionar

# Cenário: 1 Validar a funcionalidade Cadastro de Revenda Web
# Dado que eu cliquei no menu
# E que eu cliquei em Administrativo
# Quando que eu cliquei em Cadastro de Revenda Web
# Então deverei visualizar um formulário para cadastro

Cenário: Validar a funcionalidade Cidades
Dado que eu cliquei no menu
E que eu cliquei em Administrativo
Quando que eu cliquei em Cidades
Então deverei visualizar as opções para selecionar

# Cenário: Validar a funcionalidade Combustíveis
# Dado que eu cliquei no menu
# E que eu cliquei em Administrativo
# Quando que eu cliquei em Combustíveis
# Então deverei visualizar as opções para selecionar

# Cenário: 2 Validar a funcionalidade Comissões internas
# Dado que eu cliquei no menu
# E que eu cliquei em Administrativo
# Quando que eu cliquei em Comissões internas
# Então deverei visualizar as Comissões internas

Cenário: Validar a funcionalidade Cores
Dado que eu cliquei no menu
E que eu cliquei em Administrativo
Quando que eu cliquei em Cores
Então deverei visualizar as Cores para selecionar

# Cenário: 3 Validar a funcionalidade Domínios
# Dado que eu cliquei no menu
# E que eu cliquei em Administrativo
# Quando que eu cliquei em Domínios
# Então deverei visualizar os Domínios para selecionar

# Cenário: 4 Validar a funcionalidade Financeiras
# Dado que eu cliquei no menu
# E que eu cliquei em Administrativo
# Quando que eu cliquei em Financeiras
# Então deverei visualizar todas as informações Financeiras

# Cenário: 5 Validar a funcionalidade Funções do sistema
# Dado que eu cliquei no menu
# E que eu cliquei em Administrativo
# Quando que eu cliquei em Funções do sistema
# Então deverei visualizar uma listagem contendo todas as Funções do sistema

# Cenário: 6 Validar a funcionalidade Impressos
# Dado que eu cliquei no menu
# E que eu cliquei em Administrativo
# Quando que eu cliquei em Impressos
# Então deverei visualizar uma listagem contendo todos os Impressos

Cenário: Validar a funcionalidade Movimentação contas
Dado que eu cliquei no ícone Financeiro
Então deverei visualizar uma listagem contendo todas as Movimentação contas

# Cenário: Validar a funcionalidade Integrador
# Dado que eu cliquei no ícone Integrador
# Então deverei visualizar uma página contendo Teste de conexão com os portais

Cenário: Validar a funcionalidade Avaliação
Dado que eu cliquei no ícone Avaliação
Então deverei visualizar uma página contendo Avaliação de veículo

Cenário: Validar a funcionalidade NFe
Dado que eu cliquei no ícone NFe
Então deverei visualizar uma página contendo a listagem de Notas Fiscais

Cenário: Validar a funcionalidade CRM
Dado que eu cliquei no ícone CRM
Então deverei visualizar uma página contendo a listagem de Oportunidades
























#Fazer ainda
# Cenário: Validar Dashboard Geral
# Dado que eu cliquei no menu
# Quando que eu cliquei em Chamados
# Então deverei visualizar a listagem contendo todos os chamados















































































# Cenário: Validar a funcionalidade Veículos no estoque
# Quando eu clico no ícone Veículos no estoque
# Então deverei visualizar toda a listagem de veículos no estoque

# Cenário: Validar a funcionalidade Vendas mês atual
# Quando clico no ícone Vendas mês atual
# E a página é atualizada
# Então deverei visualizar uma listagem contendo a listagem de Vendas do mês atual

# Cenário: Validar a funcionalidade Avaliações pendentes
# Quando clico no ícone Avaliações pendentes
# E a página é atualizada
# Então deverei visualizar uma listagem contendo todas Avaliações pendentes

# Cenário: Validar a funcionalidade Menu
# Dado eu clico no Menu
# Quando abrir um modal 
# Então deverei visualizar todas funcionalidades do Menu

