#language: pt

#RevendaMais

Funcionalidade: Tela de inclusão de mídias 
Como cliente da RevendaMais
Quero visualizar o formulário de cadastro de produtos
Para inserir mídias nos veículos cadastrados

Contexto:
Dado que eu acessei a página home
E os componentes da página devem ser exibidos corretamente
Quando eu clico no ícone veículos
Então deverei visualizar toda a listagem de veículos


Cenário: Visualizar a listagem de veículos cadastrados
Dado que eu clico no ícone veículos
Então deverei visualizar toda a listagem de veículos cadastrados


Cenário: Visualizar o ícone mídias de veículos cadastrados
Dado que eu clico no ícone veículos
E visualizei toda a listagem de veículos cadastrados
Quando eu clico no veículo cadastrado
E abre um modal para inserção de informações
Quando eu clico em mídia
E a tela é carregada
Então as imagens poderão ser inclusas com sucesso

Cenário: Inserir mídias de veículos cadastrados
Dado que eu clico no ícone veículos
E visualizei toda a listagem de veículos cadastrados
Quando eu clico no veículo cadastrado
E abre um modal para inserção de informações
Quando eu clico em mídia
E a tela é carregada
E eu clico em importar da galeria
E eu adicono arquivos de mídias
E salvo
Então as imagens foram inclusas com sucesso


Cenário: Visualizar a midia inclusa
Dado que eu clico no ícone veículos
E visualizei toda a listagem de veículos cadastrados
Quando eu clico no veículo cadastrado
E abre um modal para inserção de informações
E eu clico em mídia
Então deverei visualizar as midias inclusas com sucesso

Cenário: Baixar o arquivo de mídia incluso  
Dado que eu clico no ícone veículos
E visualizei toda a listagem de veículos cadastrados
Quando eu clico no veículo cadastrado
E abre um modal para inserção de informações
E eu clico em mídia
E a tela é carregada
E clico em baixar
Então a mídia é baixada com sucesso


Cenário: Excluir todas as mídias de veículos cadastrados
Dado que eu clico no ícone veículos
E visualizei toda a listagem de veículos cadastrados
Quando eu clico no veículo cadastrado
E abre um modal para inserção de informações
Quando eu clico em mídia
E a tela é carregada
E eu clico em excluir todas as mídias
E clico em confirmar no modal aberto
Então as midias são excluídas com sucesso





