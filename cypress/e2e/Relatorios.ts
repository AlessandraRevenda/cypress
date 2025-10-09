import { Given, When, Then, Before } from "@badeball/cypress-cucumber-preprocessor";
import { Home } from "./elements";
import { Veiculos } from "./elements";
import { Clientes } from "./elements";
import { CadastroDeProdutos } from "./elements";

Given("que eu acessei a página home", () => {
  // Executa antes de todos os testes
  cy.login();
  cy.visit('/')
});

Then("os componentes da página devem ser exibidos corretamente", () => {
    Home.assistaVideo().should('contain', 'Assista ao vídeo')
});


Given("que eu clico no menu",  () => {
    Home.botaoMenu().click()
});

Given("digito no campo pesquisável Relatórios",  () => {
    cy.get('#filtro-nome').type('Relatórios')
});

When("deverei visualiar a listagem com todos os Relatórios existentes",  () => {
    cy.get('#sidebar').should('contain','Relatórios')
});


Given("clico em clientes",  () => {
    cy.get(':nth-child(15) > #espande > :nth-child(1) > a').click()
    // cy.get(':nth-child(14) > #espande > :nth-child(1) > a').click()
});

When("deverei visualiar a listagem com todas as opções de Relatórios de clientes",  () => {
    cy.get('#extended-search-form').should('contain','Clientes')
});

Given("clico em Financeiro",  () => {
    cy.get(':nth-child(15) > #espande > :nth-child(2) > a').click()
    // cy.get(':nth-child(14) > #espande > :nth-child(2) > a').click()
});

 When("deverei visualiar a listagem com todas as opções de Relatórios Financeiro",  () => {
    cy.get('#extended-search-form').should('contain','Financeiro')
});



Given("clico em Gerencial",  () => {
    cy.get(':nth-child(15) > #espande > :nth-child(3) > a').click()
    // cy.get(':nth-child(14) > #espande > :nth-child(3) > a').click()
});


When("deverei visualiar a listagem com todas as opções de Relatórios Gerencial",  () => {
    cy.get('#extended-search-form').should('contain','Gerencial')
});

Given("clico em NFE",  () => {
    cy.get(':nth-child(15) > #espande > :nth-child(4) > a').click()
    // cy.get(':nth-child(14) > #espande > :nth-child(4) > a').click()
});

When("deverei visualiar a listagem com todas as opções de Relatórios NFE",  () => {
    cy.get('#extended-search-form').should('contain','NFE')
});


Given("clico em Veículos",  () => {
    cy.get(':nth-child(15) > #espande > :nth-child(5) > a').click()
    // cy.get(':nth-child(14) > #espande > :nth-child(5) > a').click()
});


When("deverei visualiar a listagem com todas as opções de Relatórios Veículos",  () => {
    cy.get('#extended-search-form').should('contain','Veículos')
});


Given("eu clico em aniversariantes geral",  () => {
    cy.get('tbody > :nth-child(1) > :nth-child(3)').click()
    // cy.get(':nth-child(14) > #espande > :nth-child(5) > a').click()
});
