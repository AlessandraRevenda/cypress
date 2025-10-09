import { Given, When, Then, Before } from "@badeball/cypress-cucumber-preprocessor";
import { Home } from "./elements";

Given("que eu acessei a página home", () => {
  // Executa antes de todos os testes
  cy.login();
  cy.visit('/')
});

Then("os componentes da página devem ser exibidos corretamente", () => {
  Home.assistaVideo().should('contain', 'Assista ao vídeo')
});

Given("que eu cliquei no menu",  () => {
    Home.botaoMenu().click()
  });

  Given("digito no campo pesquisável Refinanciamento",  () => {
    cy.get('#filtro-nome').type('Refinanciamento')
  });

  Given("deverá aparecer a opção Refinanciamento",  () => {
    cy.get('#menuHeader65').contains('Refinanciamento')
  });
  
  Given("clico em pesquisar",  () => {
    cy.get(':nth-child(14) > #espande > :nth-child(2) > a').click()
    // cy.get(':nth-child(13) > #espande > :nth-child(2) > a').click()
  });

  Given("deverá aparecer toda a listagem dos Refinanciamentos",  () => {
    cy.get('#refinanciamento-grid_c3').contains('Financeira')
  });

  Given("eu clico em ações",  () => {
    cy.get(':nth-child(6) > [wrap="no-wrap"] > .btn-group > #dropdownMenu1').click()
  });
 
  Given("clico em visualizar",  () => {
    cy.get(':nth-child(6) > [wrap="no-wrap"] > .btn-group > .dropdown-menu > :nth-child(1) > .open-modal-view').click()
  });

  Given("deverá abrir um modal contendo todas as informações do Refinanciamento",  () => {
    cy.get(':nth-child(3) > .modal-title').contains('Visualizar Refinanciamento')
  });


  Given("clico em alterar",  () => {
    cy.get(':nth-child(6) > [wrap="no-wrap"] > .btn-group > .dropdown-menu > :nth-child(2) > .update').click()
  });


  Given("deverá abrir uma página para alteração das informações do Refinanciamento",  () => {
    cy.get('.page-title').contains('Editar Refinanciamento')
  });


 Given("clico em excluir",  () => {
    cy.get(':nth-child(6) > [wrap="no-wrap"] > .btn-group > .dropdown-menu > :nth-child(3) > .delete').click()
});

Given("o Refinanciamento é excluído da listagem",  () => {
    cy.get('#refinanciamento-grid_c3').contains('Financeira')
  });

Given("abre uma página para alteração das informações do Refinanciamento",  () => {
    cy.get('.page-title').contains('Editar Refinanciamento')
  });

Given("eu edito as informações",  () => {
    cy.get('#yw1 > .nav > :nth-child(2) > a').click()
    cy.get('#VeicRefinan_tpve_cod').select('AUTOMÓVEL')
    cy.get('#yw1 > .nav > :nth-child(2) > a').click()
    // cy.get('#VeicRefinan_mode_cod').select('ACURA')
    cy.get('#yw1 > .nav > :nth-child(1) > a').click()
    cy.get('#Refinanciamento_clie_adicional').type(' Alteração realizada com Cypress, por teste automatizado')
  });

  Given("clico em salvar",  () => {
    cy.get('#Cliente > .portlet-body > .form-actions > .col-md-offset-3 > .blue').click()
  });

  Given("a alterção foi salva com sucesso",  () => {
    cy.get('.display-none').contains('sucesso')
  });

  Given("eu clico em novo",  () => {
    cy.get('#yw0 > :nth-child(2) > .btn').click()
  });

  Given("abre uma página para inclusão de um novo Refinanciamento",  () => {
    cy.get('.page-title').contains('Incluir Refinanciamento')
  });
  
  Given("eu preencho as informações",  () => {
    cy.get('#Refinanciamento_clie_nome').click()
    cy.get('#Refinanciamento_clie_nome').type('Mariane Ayla Barbosa')
    cy.get('.ac_over').click()
    cy.get('#Refinanciamento_proprietario_nome').click()
    cy.get('#Refinanciamento_proprietario_nome').type('teste')
    cy.get('.ac_over').click()
    // cy.get('#Refinanciamento_func_cod').dblclick()
    // cy.get('#Refinanciamento_func_cod').select('24359')
    cy.get('#Refinanciamento_clie_adicional').type('Refinanciamento gerado automaticamente, com teste automatizado por Cypress')
    cy.get('#Cliente > .portlet-body > .form-actions > .col-md-offset-3 > [value="Salvar"]').click()
});