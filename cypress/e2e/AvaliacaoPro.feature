#language: pt

#RevendaMais

# Esses cenários cobrem as principais funcionalidades da Avaliação Pro .
# com a exibição de componentes, mostrando informações detalhadas.

Funcionalidade: Avaliação Pro
Como usuário do sistema RevendaMais
Quero ter acesso a Avaliação Pro
Para que eu possa mensurar a necessidade de ter ou não na minha empresa

Contexto: 
Dado que eu acessei a página home
Então os componentes da página devem ser exibidos corretamente


Cenário: Visualizar a Avaliação Pro
Quando eu clico no ícone do menu 
E digito no campo pesquisável Avaliação Pro
E clico em Avaliação Pro
Então a página deverá ser redirecionada para a Avaliação Pro

Cenário: Filtrar os cadastros da Avaliação Pro
Quando eu clico no ícone do menu 
E digito no campo pesquisável Avaliação Pro
E clico em Avaliação Pro
Quando eu clico em cadastros
E clico em aplicar filtro
Então a página deverá ser recarregada contendo os cadastros da Avaliação Pro

Cenário: Filtrar as avaliações da Avaliação Pro
Quando eu clico no ícone do menu 
E digito no campo pesquisável Avaliação Pro
E clico em Avaliação Pro
Quando eu clico em avaliações
E clico em aplicar filtro
Então a página deverá ser recarregada contendo as avaliações da Avaliação Pro

Cenário: Filtrar as Avaliações Pro concluídas
Quando eu clico no ícone do menu 
E digito no campo pesquisável Avaliação Pro
E clico em Avaliação Pro
Quando eu clico em concluídas
E clico em aplicar filtro
Então a página deverá ser recarregada contendo todas as Avaliações Pro concluídas

Cenário: Filtrar as Avaliações Pro excluídas
Quando eu clico no ícone do menu 
E digito no campo pesquisável Avaliação Pro
E clico em Avaliação Pro
Quando eu clico em excluído
E clico em aplicar filtro
Então a página deverá ser recarregada contendo todas as Avaliações Pro excluídas

Cenário: Validar a função solicitante da Avaliação Pro 
Quando eu clico no ícone do menu 
E digito no campo pesquisável Avaliação Pro
E clico em Avaliação Pro
Quando eu clico em solicitante
Então deverá abrir um modal para contendo opções para serem marcadas

Cenário: Filtrar um solicitante da Avaliação Pro 
Quando eu clico no ícone do menu 
E digito no campo pesquisável Avaliação Pro
E clico em Avaliação Pro
Quando eu clico em solicitante
E abre um modal com opções para serem marcadas
E eu clico em 1 teste
Então a página deverá ser recarregada contendo todas as solitações do solicitante

Cenário: Filtrar a finalidade empresa na Avaliação Pro 
Quando eu clico no ícone do menu 
E digito no campo pesquisável Avaliação Pro
E clico em Avaliação Pro
Quando eu clico em finalidade
E abre um modal com opções para serem marcadas
E eu clico em uma delas
E clico em aplicar filtro
Então a página deverá ser recarregada contendo a finalidade desejada

Cenário: Filtrar por marcador  na Avaliação Pro 
Quando eu clico no ícone do menu 
E digito no campo pesquisável Avaliação Pro
E clico em Avaliação Pro
Quando eu clico em marcdor
E abre um modal com opções para serem marcadas
E eu clico em Teste
E clico em aplicar filtro
Então a página deverá ser recarregada contendo os itens com o marcador selecionado

# Cenário: Visualizar a ficha de nova Avaliação Pro 
# Quando eu clico no ícone do menu 
# E digito no campo pesquisável Avaliação Pro
# E clico em Avaliação Pro
# E clico no botão Novo
# E abre um modal com opções para escolha
# E eu clico Nova avaliação
# Então abre uma ficha de inclusão de nova Avaliação Pro 



# Cenário: Preencher a ficha de Nova Avaliação Pro 
# Quando eu clico no ícone do menu 
# E digito no campo pesquisável Avaliação Pro
# E clico em Avaliação Pro
# E clico no botão Novo
# E abre um modal com opções para escolha
# E eu clico Nova avaliação
# E abre uma ficha de inclusão de nova Avaliação Pro
# E preencho todas as informações corretamente
# E clico em salvar
# Então visualizo a mensagem avaliação enviada com sucesso