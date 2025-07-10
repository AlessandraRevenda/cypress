#language: pt

#RevendaMais

# Esses cenários cobrem as funcionalidades do Integrador que tiveram bugs em produção
# com a exibição de componentes, mostrando informações detalhadas.


Funcionalidade: Integrador
Como usuário do sistema RevendaMais
Quero ter acesso ao Integrador
Para que eu possa visualizar a integração do sistema com os serviços web 


Contexto: 
Dado que eu acessei a tela de login
Entao que eu realizei login


Cenário: Visualizar a listagem de Integrações
Dado que eu clico no ícone Integrador
Então a página é carregada com a listagem de integrações


Cenário: Clicar em alterar dados de Integrações
Dado que eu clico no ícone Integrador
E a página é carregada com a listagem de integrações
Quando clico em alterar dados de integração
Entao deverei visualizar o modal para alterar os dados


Cenário: Alterar dados de Integrações
Dado que eu clico no ícone Integrador
E a página é carregada com a listagem de integrações
Quando clico em alterar dados de integração
E deverei visualizar o modal para alterar os dados
E clico em texto escrevendo o texto
E clico em salvar
Entao a alteração é realizada com sucesso