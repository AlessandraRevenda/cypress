#language: pt

#RevendaMais

# Esses cenários cobrem as principais funcionalidades de Lançamentos.
# com a exibição de componentes, mostrando informações detalhadas.


Funcionalidade: Lançamentos
Como usuário do sistema RevendaMais
Quero ter acesso aos Lançamentos
Para que eu possa visualizar os serviços Lançados


Contexto: 
Dado que eu acessei a página home
Então os componentes da página devem ser exibidos corretamente


Cenário: Visualizar a listagem de Lançamentos
Dado que eu clico no ícone do Menu
E digito no campo pesquisável Lançamentos
E clico em Lançamentos
Então a página é carregada com a listagem dos serviços Lançados

Cenário: Validar o campo pesquisável da listagem de Lançamentos
Dado que eu clico no ícone do Menu
E digito no campo pesquisável Lançamentos
E clico em Lançamentos
E a página é carregada com a listagem dos serviços Lançados
Quando eu digito no campo pesquisável COMMANDER 
E clico em buscar
Então deverei visualizar todos os Jeeps que tiveram lançamentos

Cenário: Validar visualização da ficha de inclusão de Lançamentos
Dado que eu clico no ícone do Menu
E digito no campo pesquisável Lançamentos
E clico em Lançamentos
E a página é carregada com a listagem dos serviços Lançados
Quando eu clico no botão Novo
Então deverei visualizar um formulário para inclusão de lançamentos


# Cenário: Preencher a ficha de inclusão de Lançamentos
# Dado que eu clico no ícone do Menu
# E digito no campo pesquisável Lançamentos
# E clico em Lançamentos
# E a página é carregada com a listagem dos serviços Lançados
# Quando eu clico no botão Novo
# E preencho a ficha de inclusão de lançamentos
# Quando eu clico em salvar
# Então o lançamento é incluso com sucesso

