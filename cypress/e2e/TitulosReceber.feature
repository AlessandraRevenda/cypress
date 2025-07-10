#language: pt

#RevendaMais

Funcionalidade: Títulos à Receber
Como cliente da RevendaMais
Quero visualizar os Títulos à Receber
Para controlar os pagamentos da minha loja

Contexto:
Dado que eu acessei a página home
E os componentes da página foram exibidos corretamente
Quando eu clico no icone financeiro
Então deverei visualizar listagem contendo Movimentação Contas

Cenário: Visualizar,filtrar todos os títulos
Dado que eu clico em contas a receber
E seleciono todos
Então deverei visualizar todos os títulos da Movimentação Contas

Cenário: 01 Visualizar, filtrar os títulos à Receber vencidos
Dado que eu clico em contas a receber
E seleciono Receber vencido
Então deverei visualizar os títulos a Receber vencidos da Movimentação Contas

Cenário: 02 Visualizar,filtrar os títulos à Receber a vencer
Dado que eu clico em contas a receber
E seleciono Receber a vencer
Então deverei visualizar os títulos Receber a vencer da Movimentação Contas

Cenário: 03 Visualizar, filtrar os títulos à Receber abertos
Dado que eu clico em contas a receber
E seleciono Receber abertos
Então deverei visualizar os títulos Receber abertos da Movimentação Contas


Cenário: 04 Receber um título, Receber vencido (NÃO RECORRENTE,SEM BAIXA)
Dado que eu clico em contas a receber
E seleciono Receber vencido
E clico em novo
Quando abre um modal 
E preencho as informações de recebimento
Então o título a Receber vencido da Movimentação Contas foi recebido fechando o modal

Cenário: 05 Receber um título, Receber a vencer (NÃO RECORRENTE,SEM BAIXA)
Dado que eu clico em contas a receber
E seleciono Receber a vencer
E clico em novo
Quando abre um modal 
E preencho as informações de recebimento
Então o título Receber a vencer da Movimentação Contas foi recebido fechando o modal

Cenário: 06 Receber um título, Receber abertos (NÃO RECORRENTE,SEM BAIXA)
Dado que eu clico em contas a receber
E seleciono Receber abertos
E clico em novo
Quando abre um modal 
E preencho as informações de recebimento
Então o título Receber abertos da Movimentação Contas foi recebido fechando o modal

