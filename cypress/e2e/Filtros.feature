#language: pt

#RevendaMais

# Esses cenários cobrem os principais filtros do sistema .
# com a exibição de componentes, mostrando informações detalhadas.



Funcionalidade: Filtros
Como cliente da RevendaMais
Quero utilizar os filtros das páginas
Para obter as informações necessárias

Contexto:
Dado que eu acessei a página home
E os componentes da página devem ser exibidos corretamente

 Cenário: Visualizar os Filtros de Veículos
 Dado que eu clico no ícone veículos
 E a página de veículos é carregada
 Então os componentes da página foram exibidos corretamente

 Cenário: Filtrar todos os veículos 
 Dado que eu clico no ícone veículos
 E a página de veículos é carregada
 Então os componentes da página foram exibidos corretamente
 Quando clicar Situação - Pre-venda
 E em 'Todos' 
 Então deverá exibir a listagem contendo todos os veículos

 Cenário: Filtrar veículos cadastrados
 Dado que eu clico no ícone veículos
 E a página de veículos é carregada
 Então os componentes da página foram exibidos corretamente
 Quando clicar Situação - Pre-venda
 E em 'Cadastrado'
 Então deverá exibir a listagem contendo os veículos cadastrados

Cenário: Filtrar veículos em estoque
Dado que eu clico no ícone veículos
E a página de veículos é carregada 
Então os componentes da página foram exibidos corretamente
Quando clicar Situação - Pre-venda
E em 'Estoque'
Então deverá exibir a listagem contendo  os veículos em estoque

 Cenário: Filtrar veículos vendidos
 Dado que eu clico no ícone veículos
 E a página de veículos é carregada 
 Então os componentes da página foram exibidos corretamente
 Quando clicar Situação - Pre-venda
 E em 'Vendido'
 Então deverá exibir a listagem contendo  os veículos vendidos

 Cenário: Filtrar veículos devolvidos
 Dado que eu clico no ícone veículos
 E a página de veículos é carregada 
 Então os componentes da página foram exibidos corretamente
 Quando clicar Situação - Pre-venda
 E em 'Devolvido'
 Então deverá exibir a listagem contendo  os veículos devolvidos

 Cenário: Filtrar veículos excluídos
 Dado que eu clico no ícone veículos
 E a página de veículos é carregada 
 Então os componentes da página foram exibidos corretamente
 Quando clicar Situação - Pre-venda
 E em 'Excluido'
 Então deverá exibir a listagem contendo  os veículos excluidos

 Cenário: Filtrar veículos transferidos
 Dado que eu clico no ícone veículos
 E a página de veículos é carregada 
 Então os componentes da página foram exibidos corretamente
 Quando clicar Situação - Pre-venda
 E em 'Transferido'
 Então deverá exibir a listagem contendo  os veículos transferidos

 Cenário: Filtrar veículos Pre-venda
 Dado que eu clico no ícone veículos
 E a página de veículos é carregada 
 Então os componentes da página foram exibidos corretamente
 Quando clicar Situação - Pre-venda
 E em 'Pre-venda'
 Então deverá exibir a listagem contendo  os veículos Pre-venda


Cenário: Filtrar todos os títulos
Dado que eu clico no icone financeiro
E visualizei a listagem contendo Movimentação Contas
Então deverei visualizar todos os títulos da Movimentação Contas

 
 Cenário: Filtrar os títulos à Receber vencidos
 Dado que eu clico no icone financeiro
 E visualizei a listagem contendo Movimentação Contas
 Quando que eu clico no icone situação
 E seleciono Receber vencidos
 Então deverei visualizar os títulos a Receber vencidos da Movimentação Contas

Cenário: Filtrar os títulos à Receber a vencer
Dado que eu clico no icone financeiro
E visualizei a listagem contendo Movimentação Contas
Dado que eu clico no icone situação
E seleciono Receber a vencer
Então deverei visualizar os títulos Receber a vencer da Movimentação Contas

Cenário: Filtrar os títulos à Receber abertos
Dado que eu clico no icone financeiro
E visualizei a listagem contendo Movimentação Contas
Quando que eu clico no icone situação
E seleciono Receber abertos
Então deverei visualizar os títulos Receber abertos da Movimentação Contas


Cenário: Filtrar os títulos à Pagar vencidos
Dado que eu clico no icone financeiro
E visualizei a listagem contendo Movimentação Contas
Quando que eu clico no icone situação
E seleciono Pagar vencidos
Então deverei visualizar os títulos a Pagar vencidos da Movimentação Contas



Cenário: Filtrar os títulos à Pagar a vencer
Dado que eu clico no icone financeiro
E visualizei a listagem contendo Movimentação Contas
Quando que eu clico no icone situação
E seleciono Pagar a vencer
Então deverei visualizar os títulos Pagar a vencer da Movimentação Contas


Cenário: Filtrar os títulos à Pagar abertos
Dado que eu clico no icone financeiro
E visualizei a listagem contendo Movimentação Contas
Quando que eu clico no icone situação
E seleciono Pagar aberto
Então deverei visualizar os títulos Pagar aberto da Movimentação Contas

Cenário: Filtrar as comissões do mês passado
Dado que eu cliquei no menu
Quando digito no campo pesquisável Comissão
E deverá aparecer a opção Comissões
E eu clico em Financeiro
E depois em Comissões 
E a página é carregada mostrando as comissões do Financeiro
Quando eu clico em mês passado
E clico em aplicar filtro
Então a página é carregada mostrando todas comissões do Financeiro do mês passado

Cenário: Filtrar as comissões do mês anterior
Dado que eu cliquei no menu
Quando digito no campo pesquisável Comissão
E deverá aparecer a opção Comissões
E eu clico em Financeiro
E depois em Comissões 
E a página é carregada mostrando as comissões do Financeiro
Quando eu clico em mês anterior
E clico em aplicar filtro
Então a página é carregada mostrando todas comissões do Financeiro do mês anterior


Cenário: Filtrar as comissões Por vendedor (1 teste)
Dado que eu cliquei no menu
Quando digito no campo pesquisável Comissão
E deverá aparecer a opção Comissões
E eu clico em Financeiro
E depois em Comissões 
E a página é carregada mostrando as comissões do Financeiro
Quando eu clico em 1 teste
E clico em aplicar filtro
Então a página é carregada mostrando todas comissões do vendedor

Cenário: Filtrar as comissões Por vendedor (Adaliton Jose)
Dado que eu cliquei no menu
Quando digito no campo pesquisável Comissão
E deverá aparecer a opção Comissões
E eu clico em Financeiro
E depois em Comissões 
E a página é carregada mostrando as comissões do Financeiro
Quando eu clico em Adaliton Jose
E clico em aplicar filtro
Então a página é carregada mostrando todas comissões do vendedor