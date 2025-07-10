#language: pt

#RevendaMais

Funcionalidade: Tela de listagem de veículos
Como cliente da RevendaMais
Quero visualizar a listagem de veículos
Para obter as informações

Contexto:
Dado que eu acessei a página home
E os componentes da página devem ser exibidos corretamente
Quando eu clico no ícone veículos
Então a página de veículos é carregada

Cenário: Validar a funcionalidade Veículos
Então eu deverei visualizar toda a listagem de veículos

Cenário: Validar a funcionalidade Filtrar dados dos veículos
Quando eu clico no botão busca avançada
Então  deve abrir um modal contendo campos para inserção de detalhes


# Cenário: ESSE Validar a funcionalidade Filtrar entradas e saidas dos veículos 
# Dado eu clico no botão busca avançada
# E que eu cliquei no campo data de entrada
# * eu seleciono uma data de entrada
# * que eu cliquei no campo data de saída
# * eu seleciono uma data de saída
# Quando clico em aplicar filtro
# Então deverei visualizar uma listagem contendo todos os veículos correspondentes a data selecionada

# Cenário: ESSE Validar a funcionalidade Filtrar saídas dos veículos
# Dado eu clico no botão busca avançada
# E que eu cliquei no campo data de entrada
# * eu seleciono uma data de entrada
# * que eu cliquei no campo data de saída
# * eu seleciono uma data de saída
# Quando clico em aplicar filtro
# Então deverei visualizar uma listagem contendo todos os veículos correspondentes a data selecionada


Cenário: Validar a funcionalidade Espécie de veículos
Dado eu clico no botão busca avançada
E que eu cliquei no campo espécie
Então deverei selecionar a opção AUTOMÓVEL

# Cenário: Validar funcionalidade Final da Placa
# Dado eu clico no botão busca avançada
# E que eu cliquei no campo final da placa
# Quando eu digitar os dados corretos '37'
# E clico em aplicar filtro
# Então deverei visualizar o veículo contendo a placa correspondente

 Cenário: Validar a funcionalidade tipo de venda
 Dado eu clico no botão busca avançada
 Então deverei selecionar a opção Todos

 Cenário: Validar a funcionalidade com arquivos
 Dado eu clico no botão busca avançada
 E que eu cliquei no campo com arquivos
 Então deverei selecionar a opção SIM 

# Cenário: Validar a funcionalidade Cliente/Fornecedor
# Dado eu clico no botão busca avançada
# E que eu digitar no campo Cliente-Fornecedor 'junior (teste) (CPF: )'
# E clico em aplicar filtro
# Então deverei visualizar o veículo cadastrado por esse cliente

Cenário: Validar a funcionalidade marcador
Dado eu clico no botão busca avançada
E que eu digitei no campo marcador '92311'
Então deverei visualizar o veículo referente ao marcador selecionado

Cenário: Filtrar todos os veículos 
Quando clicar Situação - Pre-venda
E em 'Todos' 
Então deverá exibir a listagem contendo todos os veículos

Cenário: Filtrar veículos cadastrados
Quando clicar Situação - Pre-venda
E em 'Cadastrado'
Então deverá exibir a listagem contendo os veículos cadastrados

Cenário: Filtrar veículos em estoque
Quando clicar Situação - Pre-venda
E em 'Estoque'
Então deverá exibir a listagem contendo  os veículos em estoque

Cenário: Filtrar veículos vendidos
Quando clicar Situação - Pre-venda
E em 'Vendido'
Então deverá exibir a listagem contendo  os veículos vendidos

Cenário: Filtrar veículos devolvidos
Quando clicar Situação - Pre-venda
E em 'Devolvido'
Então deverá exibir a listagem contendo  os veículos devolvidos

Cenário: Filtrar veículos excluídos
Quando clicar Situação - Pre-venda
E em 'Excluido'
Então deverá exibir a listagem contendo  os veículos excluidos

Cenário: Filtrar veículos transferidos
Quando clicar Situação - Pre-venda
E em 'Transferido'
Então deverá exibir a listagem contendo  os veículos transferidos

@tag
Cenário: Filtrar veículos Pre-venda
Quando clicar Situação - Pre-venda
E em 'Pre-venda'
Então deverá exibir a listagem contendo  os veículos Pre-venda

Cenário: Validar o cadastro de um novo veículo
Dado eu clico no ícone veículos
E clico no botão Novo
E eu deverei visualizar uma ficha para inclusão de um novo veículo
Então deverei preencher todas as informações corretamente








# Cenário: Validar toda a funcionalidade Busca Avançada
# Dado eu clico no botão busca avançada
# E eu preencher os campos data de entrada, espécie, tipo de venda, Cliente/Fornecedor
# Quando eu clico em aplicar filtro
# Então deverei visualizar o veículo correspodente a pesquisa realizada

