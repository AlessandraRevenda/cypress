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

Given("que eu clico em Menu",  () => {
    Home.botaoMenu().click()
  
});


When("digito no campo pesquisável Parametros do Sistema",  () => {
    cy.get('#filtro-nome').type('Parametros do Sistema')
  
});


When("clico em Parametros do Sistema",  () => {
    cy.get(':nth-child(5) > #espande > :nth-child(15) > a').click()
  
});


Then("a tela é carregada com os Parametros do Sistema",  () => {
    cy.get('.text-h5').should('exist')
  
});


Given("eu clico em clientes fornecedores",  () => {
    cy.get(':nth-child(2) > .q-tab__content > .q-tab__label').click()
    // cy.get(':nth-child(2) > .q-tab__content').click({force:true})
    
});


Then("a tela é carregada com os parametros de clientes fornecedores",  () => {
    cy.get('.text-h5').should('exist')
  
});


When("eu clico em Serviços",  () => {
    cy.get(':nth-child(3) > .q-tab__content > .q-tab__label').click()
  
});


Then("a tela é carregada com os parametros de Serviços",  () => {
    cy.get('.text-h5').should('exist')
  
});


When("eu clico em Estoque",  () => {
    cy.get(':nth-child(4) > .q-tab__content > .q-tab__label').click()
  
});


Then("a tela é carregada com os parametros de Estoque",  () => {
    cy.get('.text-h5').should('exist')
  
});

When("eu clico em Financeiro",  () => {
    cy.get(':nth-child(5) > .q-tab__content > .q-tab__label').click()
  
});

Then("a tela é carregada com os parametros de Financeiro",  () => {
    cy.get('.text-h5').should('exist')
  
});