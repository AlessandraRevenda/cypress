import { Given, When, Then, Before } from "@badeball/cypress-cucumber-preprocessor";
import { Home } from "./elements";
import { Veiculos } from "./elements";
import { CadastroDeProdutos } from "./elements";

Given("que eu acessei a página home", () => {
  // Executa antes de todos os testes
  cy.login();
  cy.visit("/")
});

Then("os componentes da página devem ser exibidos corretamente", () => {
  Home.assistaVideo().should('contain', 'Assista ao vídeo')
});

Given("eu clico no ícone do menu",  () => {
    Home.botaoMenu().click()
  });

  Given("digito no campo pesquisável Avaliação Pro",  () => {
    cy.get('#filtro-nome').type('Avaliação Pro')
  });

  Given("clico em Avaliação Pro",  () => {
    cy.get(':nth-child(4) > #espande > :nth-child(3) > a').type('Avaliação Pro')
  });
  
  Given("a página deverá ser redirecionada para a Avaliação Pro",  () => {
    cy.get(':nth-child(4) > #espande > :nth-child(3) > a').contains('Avaliação')
  });
  
  Given("eu clico em cadastros",  () => {
    cy.get('#VehicleEvaluation_status_0').click()
  });
  

  Given("clico em aplicar filtro",  () => {
    cy.get('#aplicar-filtro > .fa').click()
  });
  
  Given("a página deverá ser recarregada contendo os cadastros da Avaliação Pro",  () => {
    cy.get('.page-title').contains('Avaliação de veículo')
  });
  
  Given("eu clico em avaliações",  () => {
    cy.get('#VehicleEvaluation_status_1').click()
  });
  
  Given("a página deverá ser recarregada contendo as avaliações da Avaliação Pro",  () => {
    cy.get('.page-title').contains('Avaliação de veículo')
  });

  Given("eu clico em Precificações",  () => {
    cy.get('#VehicleEvaluation_status_2').click()
  });
  
  Given("a página deverá ser recarregada contendo todas Precificações da Avaliação Pro",  () => {
    cy.get('.page-title').contains('Avaliação de veículo')
  });
  
  Given("eu clico em concluídas",  () => {
    cy.get('#VehicleEvaluation_status_3').click()
  });
  
  Given("a página deverá ser recarregada contendo todas as Avaliações Pro concluídas",  () => {
    cy.get('.page-title').contains('Avaliação de veículo')
  });
  
  Given("eu clico em excluído",  () => {
    cy.get('#VehicleEvaluation_status_4').click()
  });
  
  Given("a página deverá ser recarregada contendo todas as Avaliações Pro excluídas",  () => {
    cy.get('.page-title').contains('Avaliação de veículo')
  });
  
  Given("eu clico em solicitante",  () => {
    cy.get(':nth-child(4) > .panel-heading > .panel-title > a').click()
  });
  
  Given("deverá abrir um modal para contendo opções para serem marcadas",  () => {
    cy.get('#filter2 > .panel-body').contains('1 teste')
  });
  
  Given("abre um modal com opções para serem marcadas",  () => {
    cy.get('#filter2 > .panel-body').contains('1 teste')
  });
  

  Given("eu clico em 1 teste",  () => {
    cy.get('#VehicleEvaluation_requester_id_0').click()
    cy.wait(1000)
    
  });

Given("a página deverá ser recarregada contendo todas as solitações do solicitante",  () => {
    cy.get('.page-title').contains('Avaliação de veículo')
  });

  Given("eu clico em Período",  () => {
    cy.get('.fa-calendar-o').click()
  });
  
  Given("abre um modal para ser adicionados datas",  () => {
    cy.get('.form-group').contains('De')
  });
  
  Given("eu digito uma data de inicio {string}", (texto:string) =>  {
    cy.get('#date_from').type(texto)
});

Given("uma data fim {string}", (texto:string) =>  {
    cy.get('#date_to').type(texto);
});

Given("aperto Enter",  () => {
    cy.get('#date_to').trigger('keydown', {keyCode: 13, which: 13})
  });

  Given("a página deverá ser recarregada contendo todas as informações do Período selecionado",  () => {
    cy.get('.page-title').contains('Avaliação de veículo')
  });
  

  Given("eu clico em empresa",  () => {
    cy.get(':nth-child(6) > .panel-heading > .panel-title > a').click()
  });
  
  Given("abre um modal com 02 opções para serem marcadas",  () => {
    cy.get('#filter4 > .panel-body').contains('Facebook')
  });
  
  Given("clico em Loja Car Exclusive",  () => {
    cy.get('#VehicleEvaluation_dealer_branch_id_1').click()
  });

  Given("a página deverá ser recarregada contendo todas as Avaliações Pro da empresa",  () => {
    cy.get('.page-title').contains('Avaliação de veículo')
  });
 
  Given("eu clico em finalidade",  () => {
    cy.get('.fa-filter').click()
  });

  Given("eu clico em uma delas",  () => {
    cy.get('#VehicleEvaluation_objective_2').click()
  });
  

  Given("a página deverá ser recarregada contendo a finalidade desejada",  () => {
    cy.get('.page-title').contains('Avaliação de veículo')
  });
  
  Given("eu clico em marcdor",  () => {
    cy.get('.panel-title > a > .fa-tag').click()
  });
  

//   Given("abre um modal com opções para serem marcadas",  () => {
//     cy.get('#filter6 > .panel-body').contains('Teste')
//   });
  
  Given("eu clico em Teste",  () => {
    cy.get('#VehicleEvaluation_flag_id_2').click()
  });
  
  
  Given("a página deverá ser recarregada contendo os itens com o marcador selecionado",  () => {
    cy.get('.page-title').contains('Avaliação de veículo')
  });
  

  Given("clico no botão Novo",  () => {
    cy.get('.hidden-sm > .btn-group > .btn').click()
  });
  
  Given("abre um modal com opções para escolha",  () => {
    cy.get('.hidden-sm > .btn-group > .dropdown-menu > :nth-child(1) > a').contains('Nova')
  });

  Given("eu clico Nova avaliação",  () => {
    cy.get('.hidden-sm > .btn-group > .dropdown-menu > :nth-child(1) > a').click()
  });

  Given("abre uma ficha de inclusão de nova Avaliação Pro",  () => {
    cy.get('#evaluation-title').contains('Nova Avaliação')
  });

  Given("preencho todas as informações corretamente",  () => {
    cy.wait(1000)
    cy.get('.col-xs-4 > #VehicleEvaluation_requester_id').should('be.enabled')
    cy.get('.col-xs-4 > #VehicleEvaluation_requester_id').select('1 teste')
    cy.get('#Veiculos_id_filial').select('Loja Car Exclusive')
    cy.get('.col-md-4 > #VehicleEvaluation_objective').select('Troca por novo')
    cy.get('#VehicleEvaluation_vehicle_name').type('JEEP COMMANDER 4X4 5.7 V-8 HEMI 4P(2023/2024) ICA6438')
    cy.get('#Clientes_clie_apelido_fantasia').type('Marcela Benedita da Cunha')
    cy.get('#Telefones_tele_fone').type('(47) 98773-2128')
    cy.get('#VehicleEvaluation_client_price_expectation').type('10000.000')
    // cy.get('#btn-renavan-search').type('teste')
    cy.get('#Veiculos_veic_renavan').type('teste')
    cy.get('#Veiculos_veic_placa').type('XYJ5und')
    cy.get('#Veiculos_tpve_cod').select('AUTOMÓVEL')
    cy.get('#select2-Veiculos_marc_cod-container').dblclick()
    cy.get('#select2-Veiculos_marc_cod-container').type('JEEP')
    // cy.get('#result-3cl4-60').click()
    cy.get('#select2-Veiculos_marc_cod-results').first().click()
    cy.get('#select2-Veiculos_mode_cod-container').click()
        cy.get('.select2-search__field').type('che')
        cy.get('#select2-Veiculos_mode_cod-results').first().click()
cy.get('#Veiculos_veic_anofabr').select('2024')
cy.get('#Veiculos_veic_anomodelo').select('2025', {force: true})
cy.get('#Veiculos_comb_cod').select('HÍBRIDO')
cy.get('#Veiculos_camb_cod').select('Automático')
cy.get('#select2-Veiculos_codigo_fipe-container').click()
cy.get('#select2-Veiculos_codigo_fipe-container').dblclick()
cy.get('.select2-search__field').type('Cherokee')
cy.wait(1000)
// cy.get('[id^=select2-Veiculos_codigo_fipe-result-]').dblclick()
// cy.get('#select2-Veiculos_codigo_fipe-result-hmh2-017009-7').select('Cherokee', {force: true})
cy.get('#select2-Veiculos_codigo_fipe').dblclick()
cy.get('#select2-Veiculos_codigo_fipe-results').select('Cherokee', {force: true})
    // Veiculos.marcaVeiculo().click()
    // Veiculos.selecionarMarcaVeic().contains('JEEP').click()
    // cy.wait(1000)
    // Veiculos.modeloBaseVeic().click()
    // Veiculos.resultadosModeloBase().contains('COMMANDER').click()
    // cy.wait(1000)
    // Veiculos.listagemParaSelecionar().click()
    // Veiculos.tabelaDalistagem().contains('COMMANDER LIMITED T270 TURBO').click()
    // cy.wait(1000)
    // Veiculos.anoFabricacao().select('2023')
    // cy.wait(1000)
    // cy.get('#select2-Veiculos_marc_cod-container').dblclick()
    // cy.get('#select2-Veiculos_marc_cod-container').type('JEEP')
    // cy.get('#select2-Veiculos_marc_cod-container').select('JEEP')
    // cy.get('ac_over').click()
  });
 