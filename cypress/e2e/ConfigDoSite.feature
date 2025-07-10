#language: pt

#RevendaMais

# Esses cenários cobrem as principais funcionalidades da Configurações do Site
# com a exibição de componentes, mostrando informações detalhadas.

Funcionalidade: Configurações do Site
Como usuário do sistema RevendaMais
Quero ter acesso a funcionalidade Configurações do Site
Para que eu possa explorar as funcionalidades dessa tela

Contexto: 
Dado que eu acessei a página home
Então os componentes da página devem ser exibidos corretamente 


Cenário: Visualizar o item Configurações do Site
Dado que eu cliquei no menu
E digitei no campo pesquisável Configurações do Site
Quando eu clico em Configurações do Site
Então deverei visualizar a página de configuração do site


Cenário: Clicar em Whatsapp nas Configurações do Site
Dado que eu cliquei no menu
E digitei no campo pesquisável Configurações do Site
Quando eu clico em Configurações do Site
E deverei visualizar a página de configuração do site
Quando eu clico em Whatsapp
Então a tela deverá ser carregada com as informações do Whatsapp


Cenário: Clicar em Endereços nas Configurações do Site
Dado que eu cliquei no menu
E digitei no campo pesquisável Configurações do Site
Quando eu clico em Configurações do Site
E deverei visualizar a página de configuração do site
Quando eu clico em Endereços
Então a tela deverá ser carregada com as informações do Endereços


Cenário: Clicar em Banners Desktop nas Configurações do Site
Dado que eu cliquei no menu
E digitei no campo pesquisável Configurações do Site
Quando eu clico em Configurações do Site
E deverei visualizar a página de configuração do site
Quando eu clico em Banners Desktop
Então a tela deverá ser carregada com as informações do Banners Desktop


Cenário: Clicar em Banners Mobile nas Configurações do Site
Dado que eu cliquei no menu
E digitei no campo pesquisável Configurações do Site
Quando eu clico em Configurações do Site
E deverei visualizar a página de configuração do site
Quando eu clico em Banners Mobile
Então a tela deverá ser carregada com as informações do Banners Mobile


Cenário: Clicar em Shopping nas Configurações do Site
Dado que eu cliquei no menu
E digitei no campo pesquisável Configurações do Site
Quando eu clico em Configurações do Site
E deverei visualizar a página de configuração do site
Quando eu clico em Shopping
Então a tela deverá ser carregada com as informações do Shopping


Cenário: Clicar em Depoiementos nas Configurações do Site
Dado que eu cliquei no menu
E digitei no campo pesquisável Configurações do Site
Quando eu clico em Configurações do Site
E deverei visualizar a página de configuração do site
Quando eu clico em Depoiementos
Então a tela deverá ser carregada com as informações dos Depoiementos