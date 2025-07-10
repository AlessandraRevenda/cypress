#language: pt

#RevendaMais

Funcionalidade: Nota Fiscal
Como cliente da RevendaMais
Quero acessar as Notas Fiscais
Para preenche-las validando as vendas

Contexto:
Dado que eu acessei a página home
E os componentes da página devem ser exibidos corretamente
Quando eu clico no ícone veículos
Então a página de veículos é carregada

Cenário: Validar visualização da listagem dos Veículos
Então eu deverei visualizar toda a listagem de veículos

Cenário: Filtrar os veículos Vendidos
Dado que cliquei em Veículos
E cliquei em Empresas 
E seleciono 'Loja Car Exclusive'
E clico em Situação
E seleciono 'Vendido'
Então a listagem deverá ser carregada 

Cenário: Visualizar a Nota Fiscal (Para ser Preenchida)
Dado que cliquei em Veículos
E cliquei em Empresas 
E seleciono 'Loja Car Exclusive'
E clico em Situação
E seleciono 'Vendido'
Então a listagem deverá ser carregada 
Dado que cliquei em ações
E selecionei 'Gerar nota fiscal'
Quando abrir um modal Preencher Nota Fiscal
E eu clicar selecione
E clicar em Preencher
Então deverá abrir um nota fiscal para ser preenchida

Cenário: Preencher a Nota Fiscal
Dado que cliquei em Veículos
E cliquei em Empresas 
E seleciono 'Loja Car Exclusive'
E clico em Situação
E seleciono 'Vendido'
Então a listagem deverá ser carregada 
Dado que cliquei em ações
E selecionei 'Gerar nota fiscal'
Quando abrir um modal Preencher Nota Fiscal
E eu clicar selecione
E clicar em Preencher
Então deverá abrir um nota fiscal para ser preenchida
Quando eu prencho todas as informações
E clico em salvar
Então a página deverá ser atualizada contendo 'Notas Fiscais'

Cenário: Preencher e Salvar em Rascunho 
Dado que cliquei em Veículos
E cliquei em Empresas 
E seleciono 'Loja Car Exclusive'
E clico em Situação
E seleciono 'Vendido'
Então a listagem deverá ser carregada 
Dado que cliquei em ações
E selecionei 'Gerar nota fiscal'
Quando abrir um modal Preencher Nota Fiscal
E eu clicar selecione
E clicar em Preencher
Então deverá abrir um nota fiscal para ser preenchida
Quando eu prencho todas as informações
E clico em salvar em rascunho
Então a página deverá ser carregada com a nota fiscal preenchida em rascunho

Cenário: Pré visualizar a Nota Fiscal (Após preencher, antes de salvar)
Dado que cliquei em Veículos
E cliquei em Empresas 
E seleciono 'Loja Car Exclusive'
E clico em Situação
E seleciono 'Vendido'
Então a listagem deverá ser carregada 
Dado que cliquei em ações
E selecionei 'Gerar nota fiscal'
Quando abrir um modal Preencher Nota Fiscal
E eu clicar selecione
E clicar em Preencher
Então deverá abrir um nota fiscal para ser preenchida
Quando eu prencho todas as informações
E clico em Pré-Visualizar a Danfe
Então a página deverá ser carregada com a nota fiscal preenchida em rascunho