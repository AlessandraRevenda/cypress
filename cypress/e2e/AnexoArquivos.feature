#language: pt

#RevendaMais

# Esses cenários cobrem as principais funcionalidades de Anexo de Arquivos.
# com a exibição de componentes, mostrando informações detalhadas.

Funcionalidade: Anexo de Arquivos
Como usuário do sistema RevendaMais
Quero anexar arquivos
Para que eu possa explorar a inclusão de notas, recibos, fotos e vídeos 

Contexto: 
Dado que eu acessei a página home
Então os componentes da página devem ser exibidos corretamente


# Cenário: Avaliar o sistema
# Dado que eu acessei a página home
# E os componentes da página devem ser exibidos corretamente
# Quando abre o pop-up 
# E eu clico no número 10
# E clico em enviar
# Então os componentes da página devem ser exibidos corretamente

Cenário: Visualizar o item arquivos na tela de Clientes
Dado que eu clico no ícone Clientes
E a página é carregada com a listagem de clientes
Quando eu clico em ações
E clico em visualizar
E abre um modal contendo informações do cliente
E eu clico em arquivos do cliente
Então abre um modal para inserção de arquivos

Cenário: Validar a inclusão de um arquivo na tela de Clientes
Dado que eu clico no ícone Clientes
E a página é carregada com a listagem de clientes
Quando eu clico em ações
E clico em visualizar
E abre um modal contendo informações do cliente
E eu clico em arquivos do cliente
E abre um modal para inserção de arquivos
E insiro arquivos C
Então o arquivo é inserido com sucesso


Cenário: Visualizar o arquivo incluso  na tela de Clientes
Dado que eu clico no ícone Clientes
E a página é carregada com a listagem de clientes
Quando eu clico em ações
E clico em visualizar
E abre um modal contendo informações do cliente
E clico em arquivos do cliente
E cliquei em visualizar 
Então o arquivo é inserido é visualizado com sucesso


 Cenário: Renomear o arquivo incluso  na tela de Clientes
Dado que eu clico no ícone Clientes
E a página é carregada com a listagem de clientes
Quando eu clico em ações
E clico em visualizar
E abre um modal contendo informações do cliente
E clico em arquivos do cliente
E clico em renomear
E renomeio o arquivo
E clico em salvar
Então o arquivo é renomeado com sucesso


Cenário: Excluir o arquivo incluso  na tela de Clientes
Dado que eu clico no ícone Clientes
E a página é carregada com a listagem de clientes
Quando eu clico em ações
E clico em visualizar
E abre um modal contendo informações do cliente
E clico em arquivos do cliente
E clico em excluir
E clico em sim no modal aberto
Então o arquivo é excluído com sucesso



Cenário: Visualizar o item arquivos na tela Financeiro
Dado que eu clico no ícone Financeiro
E a página é carregada com a listagem financeira
Quando eu clico em doc
E clico em arquivos
Então abre um modal para inserção de arquivos


Cenário: Validar a inclusão de um arquivo na tela Financeiro
Dado que eu clico no ícone Financeiro
E a página é carregada com a listagem financeira
Quando eu clico em doc
E clico em arquivos
E eu clico em enviar mais arquivos na tela Financeiro
Então o arquivo é inserido com sucesso


Cenário: Visualizar o arquivo incluso  na tela Financeiro
Dado que eu clico no ícone Financeiro
E a página é carregada com a listagem financeira
Quando eu clico em doc
E clico em arquivos
E clico em visualizar arquivo 
Então o arquivo é inserido é visualizado com sucesso

Cenário: Renomear o arquivo incluso  na tela Financeiro
Dado que eu clico no ícone Financeiro
E a página é carregada com a listagem financeira
Quando eu clico em doc
E clico em arquivos
E clico em renomear arquivo
E renomeio o arquivo
E clico em salvando 
Então o arquivo inserido é renomeado com sucesso

Cenário: Excluir o arquivo incluso  na tela Financeiro
Dado que eu clico no ícone Financeiro
E a página é carregada com a listagem financeira
Quando eu clico em doc
E clico em arquivos
E clico em excluir arquivo
# #E digito teste automatizado com Cypress
E clico em confirma
Então o arquivo é excluído com sucesso

Cenário: Visualizar o item arquivos na tela Veículos
Dado que eu clico no ícone Veículos
E a página é carregada com a listagem de veículos
Quando eu clico em modelo
E abre um modal com informações do veículo
E clico em arquivos do veículo
E abre um modal para inserção de arquivos

Cenário: Validar a inclusão de arquivos na tela Veículos
Dado que eu clico no ícone Veículos
E a página é carregada com a listagem de veículos
Quando eu clico em modelo
E abre um modal com informações do veículo
E clico em arquivos do veículo
E abre um modal para inserção de arquivos
E que eu insiro os arquivos
Então o arquivo é inserido com sucesso


Cenário: Visualizar o arquivo incluso  na tela de veículos
Dado que eu clico no ícone Veículos
E a página é carregada com a listagem de veículos
Quando eu clico em modelo
E abre um modal com informações do veículo
E clico em arquivos do veículo
E abre um modal para inserção de arquivos
E que eu clico em visualizar arquivo
Então o arquivo é visualizado com sucesso


Cenário: Renomear o arquivo incluso  na tela de Veículos
Dado que eu clico no ícone Veículos
E a página é carregada com a listagem de veículos
Quando eu clico em modelo
E abre um modal com informações do veículo
E clico em arquivos do veículo
E abre um modal para inserção de arquivos
E que eu clico em renomear arquivo do veículo
Então o arquivo do veículo é renomeado com sucesso

Cenário: Excluir o arquivo incluso  na tela de Veículos
Dado que eu clico no ícone Veículos
E a página é carregada com a listagem de veículos
Quando eu clico em modelo
E abre um modal com informações do veículo
E clico em arquivos do veículo
E abre um modal para inserção de arquivos
E que eu clico em excluir arquivo do veículo
Então o arquivo do veículo é excluído com sucesso