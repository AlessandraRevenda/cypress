#language: pt

#RevendaMais

    Funcionalidade: Tela de Pré-Venda
    Como cliente da RevendaMais
    Quero criar visualizar as pré-vendas
    

    Contexto:
    Dado que acessei o sistema
    E que eu clico em menu 
    E digito Pré-Venda no campo de pesquisa
    E clico em Pré-Venda
    Então deverei visualizar a página atualizada
            
    Cenário: Realizar a Pré-venda contendo erros de valores 
    # Quando eu digito 'PR' no campo veículo
    E clico no icone Pré-venda
    E digito o nome do cliente 'Teste Automatizado Da Silva Cypress'
    E seleciono o vendedor '1 teste'
    E seleciono a forma de pagamento 'Financiamento'
    E seleciono o método de pagamento 'Financiamento Próprio (Duplicatas, promissórias, carnê, etc)'
    E digito em observação de transferencia 'Pré-Venda gerada com teste automatizado por Cypress'
    E seleciono o canal de venda 
    E clico no botão mais
    E seleciono o banco 'ba'
    E seleciono a quantidade de pareclas
    E digito o valor das parcelas
    E digito o valor financiado 
    E clico em salvar
    E salvo as informações
    Então deverei visualizar uma mensagem de erro

Cenário: Realizar a Pré-venda contendo valores corretos
    # Quando eu digito 'CH' no campo veículo
    E clico no icone Pré-venda
    E digito o nome do cliente 'Teste Automatizado Da Silva Cypress'
    E seleciono o vendedor '1 teste'
    E digito o valor de venda
    E seleciono a forma de pagamento 'Financiamento'
    E seleciono o método de pagamento 'Financiamento Próprio (Duplicatas, promissórias, carnê, etc)'
    E digito em observação de transferencia 'Pré-Venda gerada com teste automatizado por Cypress'
    E seleciono o canal de venda 
    E clico no botão mais
    E seleciono o banco 'br'
    E seleciono a quantidade de pareclas
    E digito o valor das parcelas
    E digito o valor financiado 
    E clico em salvar
    E clico em transferencia
    E salvo as informações
    # Então deverei visualizar uma mensagem de sucesso
