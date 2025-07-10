#language: pt

#RevendaMais

Funcionalidade: Títulos à Pagar
Como cliente da RevendaMais
Quero visualizar os Títulos à pagar
Para controlar os pagamentos da minha loja

Contexto:
Dado que eu acessei a página home
E os componentes da página foram exibidos corretamente
Quando eu clico no icone financeiro
Então deverei visualizar listagem contendo Movimentação Contas

Cenário: Visualizar,filtrar todos os títulos
Dado que eu clico no icone contas a pagar 
E seleciono todos
Então deverei visualizar todos os títulos da Movimentação Contas

Cenário: Visualizar, filtrar os títulos à Pagar vencidos
Dado que eu clico no icone contas a pagar
Então deverei visualizar os títulos a Pagar vencidos da Movimentação Contas

Cenário: Visualizar,filtrar os títulos à Pagar a vencer
# Dado que eu clico no icone situação
E seleciono Pagar a vencer
Então deverei visualizar os títulos Pagar a vencer da Movimentação Contas

Cenário: Visualizar, filtrar os títulos à Pagar abertos
# Dado que eu clico no icone situação
E seleciono Pagar aberto
Então deverei visualizar os títulos Pagar aberto da Movimentação Contas

Cenário: 01 Pagar um título, à Pagar vencido (NÃO RECORRENTE,SEM BAIXA)
# Dado que eu clico no icone situação
E seleciono Pagar vencidos
E seleciono o título a pagar vencido
E clico em novo
Quando abre um modal 
E preencho as informações de pagamento
Então o título a Pagar vencidos da Movimentação Contas foi pago fechando o modal

Cenário: 02 Pagar um título título, à Pagar a vencer (NÃO RECORRENTE,SEM BAIXA)
# Dado que eu clico no icone situação
E seleciono Pagar a vencer
E clico em novo
Quando abre um modal 
E preencho as informações de pagamento
Então o título a Pagar a vencer da Movimentação Contas foi pago fechando o modal


Cenário: 03 Pagar um título, à Pagar abertos (NÃO RECORRENTE,SEM BAIXA)
#  #Dado que eu clico no icone situação
E seleciono Pagar aberto
E clico em novo
Quando abre um modal 
E preencho as informações de pagamento
Então o título Pagar aberto da Movimentação Contas foi pago fechando o modal

