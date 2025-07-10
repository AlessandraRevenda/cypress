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


Cenário: Visualizar o saldo da conta
Dado que eu cliquei no menu
Quando digito no campo pesquisável Financeiro
E clico em Financeiro
Quando eu clico no icone Saldo
E a página é carregada para a tela de Saldos 
Quando eu clico em Saldo da conta
Então deverá abrir um modal contendo o saldo das contas


Cenário: Selecionar o período de hoje do Saldo das Contas
Dado que eu cliquei no menu
Quando digito no campo pesquisável Financeiro
E clico em Financeiro
Quando eu clico no icone Saldo
E clico em selecionar conta ITAU TESTE
E clico em selecionar período
Então a tela é carregada contendo o saldo das contas com sucesso


Cenário: Selecionar o período de último sete dias do Saldo das Contas
Dado que eu cliquei no menu
Quando digito no campo pesquisável Financeiro
E clico em Financeiro
Quando eu clico no icone Saldo
E clico em selecionar conta ITAU TESTE
E clico em selecionar período Últimos 7 dias
Então a tela é carregada contendo o saldo das contas com sucesso


Cenário: Visualizar Comissões
Dado que eu cliquei no menu
Quando digito no campo pesquisável Financeiro
E clico em Financeiro
Quando eu clico em comissões
Então a tela é carregada contendo a listagem das comissões


Cenário: Visualizar o Comparativo de Categorias
Dado que eu cliquei no menu
Quando digito no campo pesquisável Financeiro
E clico em Financeiro
Quando eu clico em Comparativo de Categorias
Então a tela é carregada contendo a listagem com o Comparativo de Categorias


Cenário: Visualizar a Conciliação Bancária 
Dado que eu cliquei no menu
Quando digito no campo pesquisável Financeiro
E clico em Financeiro
Quando eu clico em Conciliação Bancária 
Então a tela é carregada contendo a listagem com a Conciliação Bancária 


Cenário: Visualizar o Conrole de Quitação 
Dado que eu cliquei no menu
Quando digito no campo pesquisável Financeiro
E clico em Financeiro
Quando eu clico em Conrole de Quitação
Então a tela é carregada contendo a listagem com o Conrole de Quitação


Cenário: Visualizar os Financiamentos
Dado que eu cliquei no menu
Quando digito no campo pesquisável Financeiro
E clico em Financeiro
Quando eu clico em Financiamentos
Então a tela é carregada contendo a listagem dos Financiamentos


Cenário: Visualizar o Painel
Dado que eu cliquei no menu
Quando digito no campo pesquisável Financeiro
E clico em Financeiro
Quando eu clico em Painel
Então a tela é carregada contendo o Painel Gráfico


Cenário: Visualizar o Relatório Financeiro
Dado que eu cliquei no menu
Quando digito no campo pesquisável Financeiro
E clico em Financeiro
Quando eu clico em Relatório Financeiro
Então a tela é carregada contendo a listagem com os Relatórios Financeiros 


Cenário: Validar pesquisa de Movimentação de Contas
Dado que eu cliquei no menu
Quando digito no campo pesquisável Movimentação de Contas
E clico em Movimentação de Contas
Então deverá aparecer a listagem de Movimentação de Contas


Cenário: Visualizar a listagem de Movimentação de Contas com busca avançada
Dado que eu cliquei no menu
Quando digito no campo pesquisável Movimentação de Contas
E clico em Movimentação de Contas
E deverá aparecer a listagem de Movimentação de Contas
E clico em busca avançada
Então deverá aparecer a listagem de Movimentação de Contas


Cenário: Visualizar a listagem de Movimentação de Contas Títulos baixados
Dado que eu cliquei no menu
Quando digito no campo pesquisável Movimentação de Contas
E clico em Movimentação de Contas
E deverá aparecer a listagem de Movimentação de Contas
E clico em busca avançada
Quando eu seleciono baixados sim
Então deverá aparecer a listagem de Movimentação de Contas com os títulos baixados


Cenário: Alterar parcelas em Movimentação de Contas
Dado que eu cliquei no menu
Quando digito no campo pesquisável Movimentação de Contas
E clico em Movimentação de Contas
E deverá aparecer a listagem de Movimentação de Contas
Quando eu clico em ações na listagem
E clico em Alterar
E abre um modal para incluir a alteração das parcelas
E eu altero as parcelas
E salvo
Então a alteração é realizada com sucesso


Cenário: Parcelar em Movimentação de Contas
Dado que eu cliquei no menu
Quando digito no campo pesquisável Movimentação de Contas
E clico em Movimentação de Contas
E deverá aparecer a listagem de Movimentação de Contas
Quando eu clico em ações na listagem
E clico em Parcelar
E abre um modal para parcelamento
E eu incluo as parcelas
E clico em salvar
Então o parcelamneto é realizada com sucesso
