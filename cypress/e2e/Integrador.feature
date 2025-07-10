#language: pt

#RevendaMais

# Esses cenários cobrem as principais funcionalidades do Integrador.
# com a exibição de componentes, mostrando informações detalhadas.

Funcionalidade: Integrador
Como usuário do sistema RevendaMais
Quero ter acesso ao Integrador
Para que eu possa visualizar a integração do sistema com os serviços web 


Contexto: 
Dado que eu acessei a página home
Então os componentes da página devem ser exibidos corretamente


Cenário: Visualizar a listagem de Integrações
Dado que eu clico no ícone Integrador
Então a página é carregada com a listagem de integrações


Cenário: Sincronizar todas as Integrações
Dado que eu clico no ícone Integrador
Então é carregada a página com a listagem de integrações
E clico em testar conexões
Então a sincronização é realizada


Cenário: Testar as Conexões 
Dado que eu clico no ícone Integrador
E a página é carregada com a listagem de integrações
Quando eu clico em continuar mesmo assim
E eu clico em Testar conexões 
Então a página é carregada com as integrações realizadas
