#language: pt

#RevendaMais

Funcionalidade: Tela de listagem de Cadastro de Produtos
Como cliente da RevendaMais
Quero visualizar o formulário de cadastro de produtos
Para cadastrar os produtos da minha loja

Contexto:
Dado que eu acessei a página home
E os componentes da página devem ser exibidos corretamente
Quando eu clico no ícone veículos
Então deverei visualizar toda a listagem de veículos


Cenário: Visualizar a ficha de cadastro de um produto 
Dado que eu clico no botão novo
Então deverei visualizar um formulário de cadastro de produtos

Esquema do Cenário: Cadastrar um novo produto com sucesso
Dado que eu clico no botão novo
E visualizei o formulário de cadastro de produtos
Quando eu preencher as informações corretamente de '<produto>'
E clicar em Salvar + Entrada do Estoque
Então deverei ver a página atualizada contendo Dados 

Exemplos:

| produto               |
| AUTOMÓVEL             |
# | MOTO                  |
# | CAMINHÃO              |
# | AERONAVE              |
# | QUADRICICLO           |
# | BICICLETA             |   
# | BUGGY                 |
# | CARROCERIA            |
# | CICLOMOTOR            |
# | ESPECIAL / MOTOR CASA |
# | MAQUINAS              |
# | NAUTICA               |
# | ONIBUS                |
# | PATINETE              |
# | REBOQUE               |
# | SEMI-REBOQUE          |
# | TRICICLO              |
# | UTV                   |