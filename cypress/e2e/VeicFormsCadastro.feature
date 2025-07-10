#language: pt

#RevendaMais

Funcionalidade: Tela cadastro de veículos e de formulário de entrada
Como cliente da RevendaMais
Quero visualizar a tela de veículos
Para realizar cadastros e realizar entrada de estoque

Contexto:
Dado que eu acessei a página home
E os componentes da página devem ser exibidos corretamente
Quando eu clico no ícone veículos
Então a página de veículos é carregada


Cenário: Validar a funcionalidade Veículos
Então eu deverei visualizar toda a listagem de veículos


Cenário: Cadastrar um novo veículo com sucesso
Dado eu clico no ícone veículos
E clico no botão Novo
E eu deverei visualizar uma ficha para inclusão de um novo veículo
Então deverei preencher todas as informações corretamente


Cenário: Cadastrar um novo veículo sem sucesso
Dado eu clico no ícone veículos
E clico no botão Novo
E eu deverei visualizar uma ficha para inclusão de um novo veículo
Quando eu preencher as informações contendo erros
Então deverei visualizar a mensagem de erro


Cenário: Preencher a ficha de entrada de estoque
Dado eu clico no ícone veículos
E clico no botão Novo
E eu deverei visualizar uma ficha para inclusão de um novo veículo
E deverei preencher todas as informações corretamente
E que visualizo a ficha de entrada de estoque
E preencho as informações de entrada de estoque corretamente
E clico em salvar
Então a entrada no estoque é realizada com sucesso


# Cenário: Preencher a ficha de entrada de estoque sem sucesso
# Dado eu clico no ícone veículos
# E clico no botão Novo
# E eu deverei visualizar uma ficha para inclusão de um novo veículo
# E deverei preencher todas as informações corretamente
# E que visualizo a ficha de entrada de estoque
# E preencho as informações de entrada de estoque contendo erros
# E clico em salvar
# Então deverei visualizar a mensagem de erro