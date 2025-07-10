#language: pt

#RevendaMais

# Esses cenários cobrem as principais funcionalidades da página Parametrosn do Sistema.
# com a exibição de componentes, mostrando informações detalhadas.

Funcionalidade: Página Home Parametros do Sistema
Como usuário do sistema RevendaMais
Eu quero ver os componentes da página home corretamente
Para que eu possa acessar os parametros do sistema

Contexto: 
Dado que eu acessei a página home
Então os componentes da página devem ser exibidos corretamente


Cenário: Pesquisar a funcionalidade Parametros do Sistema
Dado que eu clico em Menu
E digito no campo pesquisável Parametros do Sistema
E clico em Parametros do Sistema
Então a tela é carregada com os Parametros do Sistema


Cenário: Visualizar clientes/fornecedores em Parametros do Sistema
Dado que eu clico em Menu
E digito no campo pesquisável Parametros do Sistema
E clico em Parametros do Sistema
E a tela é carregada com os Parametros do Sistema
Quando eu clico em clientes fornecedores
Entao a tela é carregada com os parametros de clientes fornecedores


Cenário: Visualizar Serviços em Parametros do Sistema
Dado que eu clico em Menu
E digito no campo pesquisável Parametros do Sistema
E clico em Parametros do Sistema
E a tela é carregada com os Parametros do Sistema
Quando eu clico em Serviços
Entao a tela é carregada com os parametros de Serviços


Cenário: Visualizar Estoque em Parametros do Sistema
Dado que eu clico em Menu
E digito no campo pesquisável Parametros do Sistema
E clico em Parametros do Sistema
E a tela é carregada com os Parametros do Sistema
Quando eu clico em Estoque
Entao a tela é carregada com os parametros de Estoque



Cenário: Visualizar Financeiro em Parametros do Sistema
Dado que eu clico em Menu
E digito no campo pesquisável Parametros do Sistema
E clico em Parametros do Sistema
E a tela é carregada com os Parametros do Sistema
Quando eu clico em Financeiro
Entao a tela é carregada com os parametros de Financeiro