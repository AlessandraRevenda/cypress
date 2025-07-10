#language: pt

#RevendaMais

# Esses cenários cobrem as principais funcionalidades da página de Comissão.
# com a exibição de componentes, mostrando informações detalhadas.

Funcionalidade: Página Comissão.
Como usuário do sistema RevendaMais
Eu quero ver as Comissões das Vendas realizadas
Para que eu possa ter visibilidade dos meus pagamentos

Contexto: 
Dado que eu acessei a página home
Então os componentes da página devem ser exibidos corretamente

Cenário: Validar a pesquisa da opção Comissão
Dado que eu cliquei no menu
Quando digito no campo pesquisável Comissão
Então deverá aparecer a opção Comissões

Cenário: Visualizar as Comissões do Financeiro
Dado que eu cliquei no menu
Quando digito no campo pesquisável Comissão
E deverá aparecer a opção Comissões
# E eu clico em Financeiro
E depois em Comissões 
Então a página é carregada mostrando as comissões do Financeiro

Cenário: Filtrar as comissões do mês passado
Dado que eu cliquei no menu
Quando digito no campo pesquisável Comissão
E deverá aparecer a opção Comissões
# E eu clico em Financeiro
E depois em Comissões 
E a página é carregada mostrando as comissões do Financeiro
Quando eu clico em mês passado
E clico em aplicar filtro
Então a página é carregada mostrando todas comissões do Financeiro do mês passado

Cenário: Filtrar as comissões do mês anterior
Dado que eu cliquei no menu
Quando digito no campo pesquisável Comissão
E deverá aparecer a opção Comissões
# E eu clico em Financeiro
E depois em Comissões 
E a página é carregada mostrando as comissões do Financeiro
Quando eu clico em mês anterior
E clico em aplicar filtro
Então a página é carregada mostrando todas comissões do Financeiro do mês anterior


Cenário: Filtrar as comissões Por vendedor (1 teste)
Dado que eu cliquei no menu
Quando digito no campo pesquisável Comissão
E deverá aparecer a opção Comissões
# E eu clico em Financeiro
E depois em Comissões 
E a página é carregada mostrando as comissões do Financeiro
Quando eu clico em 1 teste
E clico em aplicar filtro
Então a página é carregada mostrando todas comissões do vendedor

Cenário: Filtrar as comissões Por vendedor (Adaliton Jose)
Dado que eu cliquei no menu
Quando digito no campo pesquisável Comissão
E deverá aparecer a opção Comissões
# E eu clico em Financeiro
E depois em Comissões 
E a página é carregada mostrando as comissões do Financeiro
Quando eu clico em Adaliton Jose
E clico em aplicar filtro
Então a página é carregada mostrando todas comissões do vendedor