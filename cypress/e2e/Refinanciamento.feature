#language: pt

#RevendaMais

# Esses cenários cobrem as principais funcionalidades da página Refinanciamento.
# com a exibição de componentes, mostrando informações detalhadas.

Funcionalidade: Página Refinanciamento.
Como usuário do sistema RevendaMais
Eu quero ver as opções de Refinanciamento 
Para que eu possa ter opções para ofertar ao meu cliente

Contexto: 
Dado que eu acessei a página home
Então os componentes da página devem ser exibidos corretamente

Cenário: Validar visualização da opção Refinanciamento 
Dado que eu cliquei no menu
Quando digito no campo pesquisável Refinanciamento
Então deverá aparecer a opção Refinanciamento

Cenário: Validar pesquisa por um Refinanciamento 
Dado que eu cliquei no menu
Quando digito no campo pesquisável Refinanciamento
E clico em pesquisar
Então deverá aparecer toda a listagem dos Refinanciamentos

# Cenário: Validar a visualização de um Refinanciamento  
# Dado que eu cliquei no menu
# Quando digito no campo pesquisável Refinanciamento
# E clico em pesquisar
# E deverá aparecer toda a listagem dos Refinanciamentos
# Quando eu clico em ações 
# E clico em visualizar
# Então deverá abrir um modal contendo todas as informações do Refinanciamento

Cenário: Validar visualização da função de alteração de um Refinanciamento  
Dado que eu cliquei no menu
Quando digito no campo pesquisável Refinanciamento
E clico em pesquisar
E deverá aparecer toda a listagem dos Refinanciamentos
Quando eu clico em ações 
E clico em alterar
Então deverá abrir uma página para alteração das informações do Refinanciamento

Cenário: Validar exclusão de um Refinanciamento  
Dado que eu cliquei no menu
Quando digito no campo pesquisável Refinanciamento
E clico em pesquisar
E deverá aparecer toda a listagem dos Refinanciamentos
Quando eu clico em ações 
E clico em excluir
Então o Refinanciamento é excluído da listagem

Cenário: Alterar um Refinanciamento  
Dado que eu cliquei no menu
Quando digito no campo pesquisável Refinanciamento
E clico em pesquisar
E deverá aparecer toda a listagem dos Refinanciamentos
Quando eu clico em ações 
E clico em alterar
E abre uma página para alteração das informações do Refinanciamento
Quando eu edito as informações
E clico em salvar
Então a alterção foi salva com sucesso

Cenário: Criar um Refinanciamento  
Dado que eu cliquei no menu
Quando digito no campo pesquisável Refinanciamento
E clico em pesquisar
E deverá aparecer toda a listagem dos Refinanciamentos
Quando eu clico em novo
E abre uma página para inclusão de um novo Refinanciamento
E eu preencho as informações
# E salvo