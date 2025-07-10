import { Given, When, Then, Before } from "@badeball/cypress-cucumber-preprocessor";
import { Home } from "./elements";
import { contains } from "cypress/types/jquery";

Cypress.on('uncaught:exception', (err, runnable) => {
    return false
});

Given("que eu acessei a tela de login", () => {
    // Executa antes de todos os testes
    cy.visit("https://hml.revendamais.com.br/application/index.php/site/login/4")
});



Then("que eu realizei login", () => {
    
    cy.get('#LoginForm_username').type('gracetest@revendamais.com.br')//grace@revendamais.com.br
    cy.get('#LoginForm_password').type('Teste@1000')//Loj@1010
    cy.get('[name="ok"]').click()
});

Given("que eu clico no ícone Integrador", () => {
    cy.get('a[title="Integrador"]').click({ force: false, waitForAnimations: false });
    cy.get('.stickyHeader', { timeout: 60000 }).should('exist');
});

Then("a página é carregada com a listagem de integrações", () => {
    cy.get('.stickyHeader').should('exist')
});


Given("clico em alterar dados de integração", () => {
    cy.get(':nth-child(1) > :nth-child(4) > a > .fa').click({force:true})
});


Then("deverei visualizar o modal para alterar os dados", () => {
    cy.get('#basic-1 > .modal-lg > :nth-child(1) > #modal-up-view > :nth-child(1) > .modal-title').should('exist')
});



Given("clico em texto escrevendo o texto", () => {
    cy.get('#IntegratorVehicleDefault_details').type('Teste Automatizado com Cypress.Validando correção de BUG em PRD')
});


Then("clico em salvar", () => {
    cy.get('#integrator-vehicle-apply-default-data').click()
});



Then("a alteração é realizada com sucesso", () => {
    cy.get('.toast').should('exist')
});

