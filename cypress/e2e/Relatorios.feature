#language: pt

#RevendaMais

# Esses cenários cobrem as principais funcionalidades de Relatórios.
# com a exibição de componentes, mostrando informações detalhadas.


Funcionalidade: Relatórios
Como usuário do sistema RevendaMais
Quero ter acesso aos relatórios 
Para que eu possa visualizar as informações detalhadamente

Contexto: 
Dado que eu acessei a página home
Então os componentes da página devem ser exibidos corretamente


Cenário: Visualizar a listagem de Relatórios
Dado que eu clico no menu
E digito no campo pesquisável Relatórios
Então deverei visualiar a listagem com todos os Relatórios existentes

Cenário: Visualizar a listagem de Relatórios de Clientes
Dado que eu clico no menu
E digito no campo pesquisável Relatórios
E clico em clientes
Então deverei visualiar a listagem com todas as opções de Relatórios de clientes


Cenário: Visualizar a listagem de Relatórios de Financeiro
Dado que eu clico no menu
E digito no campo pesquisável Relatórios
E clico em Financeiro
Então deverei visualiar a listagem com todas as opções de Relatórios Financeiro


Cenário: Visualizar a listagem de Relatórios de Gerencial
Dado que eu clico no menu
E digito no campo pesquisável Relatórios
E clico em Gerencial
Então deverei visualiar a listagem com todas as opções de Relatórios Gerencial


Cenário: Visualizar a listagem de Relatórios NFE
Dado que eu clico no menu
E digito no campo pesquisável Relatórios
E clico em NFE
Então deverei visualiar a listagem com todas as opções de Relatórios NFE


Cenário: Visualizar a listagem de Relatórios Veículos
Dado que eu clico no menu
E digito no campo pesquisável Relatórios
E clico em Veículos
Então deverei visualiar a listagem com todas as opções de Relatórios Veículos


Cenário: Clicar na listagem de Relatórios de Clientes
Dado que eu clico no menu
E digito no campo pesquisável Relatórios
E clico em clientes
E deverei visualiar a listagem com todas as opções de Relatórios de clientes
E eu clico em aniversariantes geral
