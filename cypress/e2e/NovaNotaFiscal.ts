import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import { Veiculos } from "./elements";
import { faker, fakerID_ID } from '@faker-js/faker';
import Gerar from './GeradorDados';

Cypress.on('uncaught:exception', (err, runnable) => {
  return false
})

Given("que eu acessei a página home", () => {
    // Executa antes de todos os testes
    cy.login();
    cy.visit('/')
  });


  Given("os componentes da página devem ser exibidos corretamente", () => {
    Veiculos.componentesPagVeic().should('contain', 'Dashboard')
  });

  Given("eu clico no ícone NFSE", () => {
    cy.get('#menuOptions > :nth-child(6) > a').click()
  });
  
  Given("a página de NFSE é carregada", () => {
    cy.wait(1000)
    cy.get('.page-title').should('contain', 'Notas Fiscais')
  });
  
  Given("eu clico em Nova NF-e", () => {
    cy.get('#yw1 > .green').click()
  });
  
  Given("deverá abrir uma NFe para ser preenchida", () => {
    cy.wait(1000)
    cy.get(':nth-child(1) > .form-section').should('contain', 'Cabeçalho da Nota')
  });
  

  Given("eu preencho as informações da Nova Nota Fiscal", () => {
    cy.get('#NfeNota_nfe_empresa_id').select('Loja Car Exclusive')
    cy.get('#NfeNota_nfe_nat_ope_tipo').select('SAIDA')
    cy.get('#NfeNota_nat_ope_cod').select('Venda')
    cy.get('#NfeNota_nfe_finalidade').select('NF-E NORMAL')
    cy.get('#NfeNota_nfe_indicador_operacao').select('Estadual')
    cy.get('#NfeNota_id_serie').select('Série: 1')
});


Given("eu preencho as informações do destinatário", () => {
    cy.get('#NfeNota_nfe_pess_nome').click()
    cy.get('#NfeNota_nfe_pess_nome').type('Teste Automatizado da Silva Cypress')
    cy.wait(5000)
    cy.get('.ac_over').click()
    cy.get('#NfeNota_nfe_clie_cpf_cnpj').type(Gerar.CPF())
    cy.get('#NfeNota_nfe_clie_apelido_fantasia').type(Gerar.Nome())
    cy.get('#NfeNota_nfe_endr_cep_cli').type('21010101')
    cy.get('#NfeNota_nfe_endr_nome_cli').type('Rua: dos testes')
    cy.get('#NfeNota_nfe_endr_bairro_cli').type('Visual Studio Code')
    cy.get('#NfeNota_nfe_endr_numero_cli').type('N:10')
    cy.get('#NfeNota_nfe_endr_complemento_cli').type('Número: 10 Fundos')
    cy.get('#NfeNota_nfe_esta_cod_cli').select('Rio Grande do Sul')
    cy.get('#NfeNota_nfe_cida_cod_cli').select(1)
    //cy.get('#NfeNota_nfe_pess_nome').type(Gerar.Nome())
    //cy.get(':nth-child(2) > .col-lg-6 > .input-group > .input-group-btn > .green').click()
});

Given("eu preencho os dados do produto", () => {
    cy.get('#btn-add-item-veiculo').click()
    cy.wait(5000)
    //cy.get('[data-top="1365.36105696875"]').click()
    cy.get('#NfeNotaitens_conf_fisc_id').select(1)
    cy.get('#NfeNotaitens_marca_modelo').type('COMMANDER LIMITED T270 TURBO FLEX')
    cy.get('.ac_over').click()
    cy.get('#NfeNotaitens_nfe_item_veic_chassi').type('00000')
    cy.get(':nth-child(9) > :nth-child(3) > .input-group').type('87032310')
    cy.get('#NfeNotaitens_nfe_item_ncm_desc').click()
    cy.get('#NfeNotaitens_nfe_item_ncm_desc').type('1',{force:true})
    cy.get('#NfeNotaitens_nfe_item_ncm_desc').type('1',{force:true})
    cy.get('#NfeNotaitens_nfe_item_vl_venda').type('15000.000')
    cy.get('#NfeNotaitens_nfe_item_vl_compra').type('1500.000')
    cy.get('#NfeNotaitens_nfe_item_usado').select('0')
    cy.get('#NfeVehicle_operation_type').select('1')
    cy.get('#NfeVehicle_color_code').type('0')
});


Given("preencho as Informações de veículo 0km", () => {
  cy.get('#NfeVehicle_serial_number').type('1')
  cy.get('#NfeVehicle_color_name').type('BRANCO')
  cy.get('#NfeVehicle_paint_type').type('FOSCA')
  cy.get('#NfeVehicle_paint_type').type('250')
  cy.get('#NfeVehicle_horse_power').type('116')
  cy.get('#NfeVehicle_gross_weight').type(`458`)
  cy.get('#NfeVehicle_horse_power').type('450,000', {force:true})
  cy.get('#NfeVehicle_vehicle_type').select(1)
  cy.get('#NfeVehicle_vehicle_category').select(1)
  cy.get('#NfeVehicle_fuel_type').select(8)
  cy.get('#NfeVehicle_color_code_detran').select(4)
  cy.get('#NfeVehicle_motor_cid').type('116')
  cy.get('#NfeVehicle_net_weight').type('350')
  cy.get('#NfeVehicle_passanger_capacity').type('4')
  cy.get('#NfeVehicle_net_weight').type('350,00')
  cy.get('#NfeVehicle_fuel_type').type('1')
  cy.get('#NfeVehicle_motor_number').type('0')
  cy.get('#NfeVehicle_max_traction_capacity').type('300,00')
  cy.get('#NfeVehicle_between_axis_distance').type('4')
  cy.get('#NfeVehicle_vehicle_type').type('25')
  cy.get('#NfeVehicle_make_code').type('10')
  cy.get('#sendButtonItem').click()
});

Given("a nova nota fiscal é gerada com sucesso", () => {
  cy.get('#sendButton').click()
});

Given("clico em salvar em rascunho", () => {
  cy.get('#sendButton').click()
});


Then("a nova nota fiscal é salva com sucesso", () => {
  cy.get('.summary').should('contain', 'Exibindo')
});


Given("clico em salvar pré visualizar", () => {
  cy.get('.col-md-offset-3 > .btn-primary').click()
  cy.wait(1000)
});

Then("a nova nota fiscal é visualizada com sucesso", () => {
  
});


Given("eu preencho errado os dados do produto", () => {
  cy.get('#btn-add-item-veiculo').click()
  cy.wait(5000)
  cy.get('#NfeNotaitens_conf_fisc_id').select(1)
  cy.get('#NfeNotaitens_marca_modelo').type('COMMANDER LIMITED T270 TURBO FLEX')
  cy.get('.ac_over').click()
  cy.get('#NfeNotaitens_nfe_item_veic_chassi').type('00000')
  cy.get(':nth-child(9) > :nth-child(3) > .input-group').type('0')
  cy.get('#NfeNotaitens_nfe_item_ncm_desc').click()
  cy.get('#NfeNotaitens_nfe_item_ncm_desc').type('1',{force:true})
  cy.get('#NfeNotaitens_nfe_item_ncm_desc').type('1',{force:true})
  cy.get('#NfeNotaitens_nfe_item_vl_venda').type('15000.000')
  cy.get('#NfeNotaitens_nfe_item_vl_compra').type('1500.000')
  cy.get('#NfeNotaitens_nfe_item_usado').select('0')
  cy.get('#NfeVehicle_operation_type').select('1')
  cy.get('#NfeVehicle_color_code').type('0')
  //cy.get('#NfeNota_nfe_pess_nome').type('Cypress,')
  cy.get('#sendButtonItem').click()

});

Then("não é possivel gerar a nova nota fiscal", () => {
  cy.get('#modal-up-view > .modal-body > :nth-child(3)').should('contain', 'inválido')
  
});
