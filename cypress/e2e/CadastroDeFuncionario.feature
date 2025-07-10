#language: pt

#RevendaMais

# Esses cenários cobrem as principais funcionalidades da página de Cadastro de Funcionários.
# com a exibição de componentes, mostrando informações detalhadas.

Funcionalidade: Página Cadastro de Funcionários
Como usuário do sistema RevendaMais
Eu quero ver os Funcionários cadastrados no sistema
Para que eu possa ter controle dos meus funcionários

Contexto: 
Dado que eu acessei a página home
Então os componentes da página devem ser exibidos corretamente

Cenário: Visualizar a listagem de Funcionários
Dado que eu cliquei no menu
Quando digito no campo pesquisável Funcionário
E cliquei em Funcionários
Então deverá aparecer a listagem contendo todos os funcionários 

Cenário: Visualizar a ficha de um Funcionário Cadastrado
Dado que eu cliquei no menu
Quando digito no campo pesquisável Funcionário
E cliquei em Funcionários
Então deverá aparecer a listagem contendo todos os funcionários 
Quando eu clico em ações 
E clico em Visualizar
Então a página é carregada contendo todas as informações do funcionário cadastrado

Cenário: Alterar a ficha de um Funcionário Cadastrado
Dado que eu cliquei no menu
Quando digito no campo pesquisável Funcionário
E cliquei em Funcionários
Então deverá aparecer a listagem contendo todos os funcionários 
Quando eu clico em ações 
E clico em Alterar
E a página é carregada contendo todas as informações do funcionário cadastrado para alterar
E eu realizo a alterção 
E salvo
Então o cadastro é alterado com sucesso

Cenário: Inativar a ficha de um Funcionário Cadastrado
Dado que eu cliquei no menu
Quando digito no campo pesquisável Funcionário
E cliquei em Funcionários
Então deverá aparecer a listagem contendo todos os funcionários 
Quando eu clico em ações 
E clico em Inativar
Então o cadastro é inativado com sucesso

Cenário: Ativar a ficha de um Funcionário Cadastrado
Dado que eu cliquei no menu
Quando digito no campo pesquisável Funcionário
E cliquei em Funcionários
Então deverá aparecer a listagem contendo todos os funcionários 
Quando eu clico em ações 
E clico em status
E clico em inativo
E a listagem de inativos é carregada
E clico em ações
E clico em ativar
Então o cadastro é Ativado com sucesso

Cenário: Cadastrar um novo Funcionário (Sem Procuração, Não Vendedor)
Dado que eu cliquei no menu
Quando digito no campo pesquisável Funcionário
E cliquei em Funcionários
Então deverá aparecer a listagem contendo todos os funcionários 
Quando eu clico em novo
E abre uma página para cadastro
E eu preencho as informações corretamente
E clico em proxima
E passo a página
E ando mais uma
E escrevo o cargo
E clico em salvar
Então o cadastro é Ativado com sucesso

Cenário: Cadastrar um novo Funcionário (Com Procuração, Não Vendedor)
Dado que eu cliquei no menu
Quando digito no campo pesquisável Funcionário
E cliquei em Funcionários
Então deverá aparecer a listagem contendo todos os funcionários 
Quando eu clico em novo
E abre uma página para cadastro
E eu preencho as informações corretamente
E clico em Procuração
E clico em proxima
E passo a página
E ando mais uma
E escrevo o cargo
E clico em salvar
Então o cadastro é Ativado com sucesso


Cenário: Cadastrar um novo Funcionário (Sem Procuração,Vendedor)
Dado que eu cliquei no menu
Quando digito no campo pesquisável Funcionário
E cliquei em Funcionários
Então deverá aparecer a listagem contendo todos os funcionários 
Quando eu clico em novo
E abre uma página para cadastro
E eu preencho as informações corretamente
E clico em proxima
E passo a página
E ando mais uma
E escrevo o cargo
E clico em é vendedor 'Sim'
E preencho a comissão
E clico em salvar
Então o cadastro é Ativado com sucesso

Cenário: Cadastrar um novo Funcionário (Com Procuração, Vendedor)
Dado que eu cliquei no menu
Quando digito no campo pesquisável Funcionário
E cliquei em Funcionários
Então deverá aparecer a listagem contendo todos os funcionários 
Quando eu clico em novo
E abre uma página para cadastro
E eu preencho as informações corretamente
E clico em Procuração
E clico em proxima
E passo a página
E ando mais uma
E escrevo o cargo
E clico em é vendedor 'Sim'
E preencho a comissão
E clico em salvar
Então o cadastro é Ativado com sucesso