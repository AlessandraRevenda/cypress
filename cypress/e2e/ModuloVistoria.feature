#language: pt

#RevendaMais

# Esses cenários cobrem as principais funcionalidades da Módulo vistoria.
# com a exibição de componentes, mostrando informações detalhadas.

Funcionalidade: Módulo Vistoria
Como usuário do sistema RevendaMais
Quero ter acesso ao Módulo Vistoria
Para que eu possa contabilizar os veículos vistoriados

Contexto: 
Dado que eu acessei a página home
Então os componentes da página devem ser exibidos corretamente

Cenário: Visualizar os TIPOS DE CHECKLIST (Módulo Vistoria)
Quando eu clico no ícone do menu 
E digito no campo pesquisável estoque e clico em vistoria
E clico em Tipos De Vistoria
Então a página deverá ser redirecionada para a Módulo Vistoria Checklist

Cenário: Visualizar Vistorias de CONFIGURAÇÃO GERAIS (Módulo Vistoria)
Dado que eu acessei a página home
Quando eu clico no ícone do menu 
E digito no campo pesquisável estoque e clico em vistoria
Então a página deverá ser redirecionada para a Módulo Vistoria

Cenário: Visualizar Vistorias de tipo ENTRADAS (Módulo Vistoria)
Dado que eu acessei a página home
Quando eu clico no ícone do menu
E digito no campo pesquisável estoque e clico em vistoria
E clico em ENTRADAS
Então deverei visualizar todas as vistorias de entrada

Cenário: Visualizar Vistorias de tipo SAÍDAS (Módulo Vistoria - tipo de vistoria)
Quando eu clico no ícone do menu
E digito no campo pesquisável estoque e clico em vistoria
E seleciono SAÍDAS
Então deverei visualizar todas as saídas de vistorias
#
Cenário: Visualizar VISTORIA DE CONFIGURAÇÃO GERAIS EXCLUÍDOS (situação Vistoria)
Quando eu clico no ícone do menu 
E digito no campo pesquisável estoque e clico em vistoria
E seleciono Excluído 
Então deverei visualizar todas vistorias EXCLUÍDAS
#
Cenário: Visualizar Vistoria ENTRADA CONSIGNADO (Módulo Vistoria)
Quando eu clico no ícone do menu 
E digito no campo pesquisável estoque e clico em vistoria
E clico em entrada consignado
Então deverei visualizar todas as Vistoria de veículos consignados
#
Cenário: Visualizar VISTORIA DE REVISÃO (Módulo Vistoria)
Quando eu clico no ícone do menu 
E digito no campo pesquisável estoque e clico em vistoria
E clico em vistoria de revisão
Então deverei visualizar todas as Vistorias de revisão de veículos
#
Cenário: Visualizar VISTORIA DE SAÍDA DE CONSIGNADO (Módulo Vistoria)
Quando eu clico no ícone do menu 
E digito no campo pesquisável estoque e clico em vistoria
E clico em saída de consignado
Então deverei visualizar toda as Vistorias de saída de consignado
#
Cenário: Visualizar VISTORIA DE SAÍDA DE VEÍCULO VENDIDO (Módulo Vistoria - situação veiculo)
Quando eu clico no ícone do menu 
E digito no campo pesquisável estoque e clico em vistoria
E clico em veículo vendido
Então deverei visualizar todas as Vistorias de veículos vendidos
#
Cenário: Visualizar vistorias finalizadas (situação Vistoria)
Quando eu clico no ícone do menu
E digito no campo pesquisável estoque e clico em vistoria
E clico em finalizadas
Então deverei visualizar todas as Vistorias finalizadas
#
Cenário: Visualizar vistorias em rascunho (situação Vistoria)
Quando eu clico no ícone do menu
E digito no campo pesquisável estoque e clico em vistoria
E clico em rascunho
Então deverei visualizar todas as Vistorias em rascunho
#
Cenário: Visualizar vistorias excluídas (Módulo Vistoria - situação veiculo)
Quando eu clico no ícone do menu
E digito no campo pesquisável estoque e clico em vistoria
E clico em excluídas - situacao veiculo
Então deverei visualizar todas as Vistorias de veiculos excluídos
#
Cenário: Visualizar vistorias de veículos cadastrados (Módulo Vistoria - situacao veiculo)
Quando eu clico no ícone do menu
E digito no campo pesquisável estoque e clico em vistoria
E clico em veículos cadastrados
Então deverei visualizar todas as Vistorias de veículos cadastrados
#
Cenário: Visualizar vistorias de veículos em estoque (Módulo Vistoria - situacao veiculo)
Quando eu clico no ícone do menu 
E digito no campo pesquisável estoque e clico em vistoria
E clico em estoque
Então deverei visualizar todas as Vistorias de veículos em estoque
#
Cenário: Visualizar vistorias de veículos devolvidos (Módulo Vistoria - situacao veiculo)
Quando eu clico no ícone do menu
E digito no campo pesquisável estoque e clico em vistoria
E clico em Devolvido
Então deverei visualizar todas as Vistorias de veículos devolvidos
#
Cenário: Visualizar situação de vistorias de veículos Pré-venda (Módulo Vistoria - situação veiculo)
Quando eu clico no ícone do menu 
E digito no campo pesquisável estoque e clico em vistoria
E clico em Pré-venda
Então deverei visualizar todas as Vistorias de veículos em Pré-venda
#