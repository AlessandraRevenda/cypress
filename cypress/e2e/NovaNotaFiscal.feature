#language: pt

#RevendaMais

Funcionalidade: Nova Nota Fiscal
Como cliente da RevendaMais
Quero acessar as Novas Notas Fiscais
Para preenche-las validando as vendas

Contexto:
Dado que eu acessei a página home
E os componentes da página devem ser exibidos corretamente
Quando eu clico no ícone NFSE
Então a página de NFSE é carregada


Cenário: Visualizar a Nova Nota Fiscal (Para ser Preenchida)
Dado eu clico no ícone NFSE
E a página de NFSE é carregada
Quando eu clico em Nova NF-e
Então deverá abrir uma NFe para ser preenchida


 Cenário: Preencher a Nova Nota Fiscal 
 Dado eu clico no ícone NFSE
 E a página de NFSE é carregada 
 E eu clico em Nova NF-e
 E deverá abrir uma NFe para ser preenchida
 Quando eu preencho as informações da Nova Nota Fiscal
 Quando eu preencho as informações do destinatário
 Quando eu preencho os dados do produto
 E preencho as Informações de veículo 0km
 Então a nova nota fiscal é gerada com sucesso

 Cenário: Preencher a Nova Nota Fiscal contendo erros 
 Dado eu clico no ícone NFSE
 E a página de NFSE é carregada 
 E eu clico em Nova NF-e
 E deverá abrir uma NFe para ser preenchida
 Quando eu preencho as informações da Nova Nota Fiscal
 Quando eu preencho as informações do destinatário
 Quando eu preencho errado os dados do produto
 E preencho as Informações de veículo 0km
 Então não é possivel gerar a nova nota fiscal


Cenário: Preencher e Salvar em Rascunho 
 Dado eu clico no ícone NFSE
 E a página de NFSE é carregada 
 E eu clico em Nova NF-e
 E deverá abrir uma NFe para ser preenchida
 Quando eu preencho as informações da Nova Nota Fiscal
 Quando eu preencho as informações do destinatário
 Quando eu preencho os dados do produto
 E preencho as Informações de veículo 0km
 E clico em salvar em rascunho
 Então a nova nota fiscal é salva com sucesso

 Cenário: Pré visualizar a Nota Fiscal (Após preencher, antes de salvar)
 Dado eu clico no ícone NFSE
 E a página de NFSE é carregada 
 E eu clico em Nova NF-e
 E deverá abrir uma NFe para ser preenchida
 Quando eu preencho as informações da Nova Nota Fiscal
 Quando eu preencho as informações do destinatário
 Quando eu preencho os dados do produto
 E preencho as Informações de veículo 0km
 E clico em salvar pré visualizar
 Então a nova nota fiscal é visualizada com sucesso

