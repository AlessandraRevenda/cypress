#language: pt

#RevendaMais

# Esses cenários cobrem as principais funcionalidades da página Financeiro.
# com a exibição de componentes, mostrando informações detalhadas.

Funcionalidade: Página Financeiro.
Como usuário do sistema RevendaMais
Eu quero ver as opções do Financeiro 
Para que eu possa visualizar a saúde financeira da empresa 

Contexto: 
Dado que eu acessei a página home
Então os componentes da página devem ser exibidos corretamente


Cenário: Validar pesquisa pelo ícone Financeiro
Dado que eu cliquei no menu
Quando digito no campo pesquisável Financeiro
E clico em Financeiro
Então deverá aparecer a listagem do Financeiro


Cenário: Validar pesquisa pelo ícone Financeiro EXPORTAÇÃO DE RELATÓRIOS
Dado que eu cliquei no icone Financeiro
Quando eu clico em ações
Então deverei visualizar um modal contendo itens para exportação


Cenário: Validar exportação do XLSX
Dado que eu cliquei no icone Financeiro
Quando eu clico em ações
E deverei visualizar um modal contendo itens para exportação
Quando eu clico em exportar XLSX 
Então deverei visualizar o download do arquivo no meu computador


Cenário: Validar exportação do XLSX CONTÁBIL
Dado que eu cliquei no icone Financeiro
Quando eu clico em ações
E deverei visualizar um modal contendo itens para exportação
Quando eu clico em exportar XLSX CONTÁBIL
E abre um modal para confirmação de data 
E eu clico em gerar
Então deverei visualizar o download do arquivo no meu computador


Cenário: Validar exportação do XLSX PLANO DE CONTAS
Dado que eu cliquei no icone Financeiro
Quando eu clico em ações
E deverei visualizar um modal contendo itens para exportação
Quando eu clico em exportar XLSX PLANO DE CONTAS
E abre um modal para confirmação de data da exportação
E eu clico em gerar
Então deverei visualizar o download do arquivo no meu computador