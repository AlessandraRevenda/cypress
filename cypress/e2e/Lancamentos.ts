import { Given, When, Then, Before } from "@badeball/cypress-cucumber-preprocessor";
import { Home } from "./elements";
import { contains } from "cypress/types/jquery";



Given("que eu acessei a página home", () => {
    // Executa antes de todos os testes
    cy.login()
    cy.visit('/')
});


Then("os componentes da página devem ser exibidos corretamente", () => {
    Home.assistaVideo().should('contain', 'Assista ao vídeo')
});


Given("que eu clico no ícone do Menu",  () => {
    Home.botaoMenu().click()
  });

  Given("digito no campo pesquisável Lançamentos",  () => {
    cy.get('#filtro-nome').type('Lançamentos')
  });
  
  Given("clico em Lançamentos",  () => {
    cy.get(':nth-child(8) > #espande > :nth-child(5) > a').click()
    // cy.get(':nth-child(8) > #espande > :nth-child(4) > a').click()
    // cy.get(':nth-child(7) > #espande > :nth-child(4) > a').click()
  });
  

  When("a página é carregada com a listagem dos serviços Lançados",  () => {
    cy.get('.page-title').should('contain','Lançamentos')
  });
  
  
  When("eu digito no campo pesquisável COMMANDER",  () => {
    cy.get('#Manutencoes_extended_search').click()
    cy.get('#Manutencoes_extended_search').type('COMMANDER ')
  });
  

  Given("clico em buscar",  () => {
    cy.get('#extended-search-form > :nth-child(1) > #yw0 > :nth-child(1) > #extended-search-button').click()
  });

  
  When("deverei visualizar todos os Jeeps que tiveram lançamentos",  () => {
    cy.get('.summary').should('contain','Exibindo')
  });
  

  Given("eu clico no botão Novo",  () => {
    cy.get('#yw0 > :nth-child(2) > .btn').click()
  });


  When("deverei visualizar um formulário para inclusão de lançamentos",  () => {
    cy.get('.page-title').should('contain','Lançamentos')
  });


  Given("preencho a ficha de inclusão de lançamentos",  () => {
    cy.get(':nth-child(5) > .col-md-9 > .btn-group > .btn').click()
    // cy.get('#form_btn_set_flag_102568').click()
    cy.get('#Manutencoes_manu_dtservico').click()
    cy.get('.ui-datepicker-days-cell-over > .ui-state-default').click()
    
    cy.get('#Manutencoes_manu_dtpgto').click({force: true})
    cy.wait(500)
    cy.get('.ui-state-default').last().click({force: true})
    //cy.get('#ui-datepicker-div').click()
    //cy.get('.ac_over').click()

    cy.get('#Manutencoes_manu_descr').type('Teste Automatizado C/ Cypress')
    // cy.get('#Manutencoes_manu_status').click({force:true})
    cy.get('#Manutencoes_manu_status').select('Pago pela loja')
    cy.get('#Manutencoes_marca_modelo').type('COMMANDER')
    cy.get('.ac_over').click({force:true})
    cy.get('#Manutencoes_valor').type('50.00')
    cy.wait(2000)
    cy.get('#btn-add-vehicle').click()
  });


  Given("eu clico em salvar",  () => {
    cy.get('#salvar').click()
  });

  When("o lançamento é incluso com sucesso",  () => {
    cy.get('.display-none').should('contain','sucesso')
  });
  
  