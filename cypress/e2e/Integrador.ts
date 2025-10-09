import { Given, When, Then, Before } from "@badeball/cypress-cucumber-preprocessor";
import { Home } from "./elements";
import { contains } from "cypress/types/jquery";

Cypress.on('uncaught:exception', (err, runnable) => {
    return false
});

Given("que eu acessei a página home", () => {
    // Executa antes de todos os testes
    cy.login()
    cy.visit("/")
});


Then("os componentes da página devem ser exibidos corretamente", () => {
    cy.wait(3000)
    Home.assistaVideo().should('contain', 'Assista ao vídeo')
});


Given("que eu clico no ícone Integrador", () => {
    cy.get('a[title="Integrador"]').click({ force: false, waitForAnimations: false });
    cy.get('.stickyHeader', { timeout: 60000 }).should('exist');
});

Then("a página é carregada com a listagem de integrações", () => {
    cy.get('.stickyHeader').should('exist')
});


Then("a sincronização é realizada", () => {

    cy.get('.margin-bottom-20').should('contain', 'teste')
});

Then("é carregada a página com a listagem de integrações", () => {
    // cy.get('.container > h1').should('contain', 'Teste')
    cy.get('#main > :nth-child(6) > .btn').should('contain', 'Test')
    //cy.get('#main > :nth-child(6) > .btn').should('contain', 'Test')

});

Given("clico em testar conexões", () => {
    cy.get('a[title="Testar as conexões do seu!"]').click()
});

Given("eu clico em continuar mesmo assim", () => {
    // cy.get('#not-succeded-btns > .btn').click({force:true})
});

Given("eu clico em sincronizar todos", () => {
    cy.get('#main > :nth-child(4) > .btn').click()
});

Then("aparece um modal de sincronização", () => {
    cy.get('#basic > .modal-dialog > .modal-content > #modal-up-view > .modal-header > .modal-title').should('contain', 'Sincronizar')
});

Given("eu clico em continuar", () => {
    cy.get('#not-succeded-btns > .btn').click()
});

Then("abre um modal de alerta", () => {
    cy.get('.sweet-alert').should('contain', 'Atenção')
});
Then("aparece um modal de alerta", () => {
    cy.get('#basic > .modal-dialog > .modal-content > #modal-up-view > .modal-header > .modal-title').should('contain', 'Sincronizar veículos')
});

Given("eu clico em continuar ", () => {
    cy.get('.syncronize-for-real').click()
});

Given("eu clico em ok", () => {
    cy.get('.confirm').click()
});

Then("a sincronização de toda a listagem é realizada", () => {
    cy.get('.summary').should('contain', 'Exibindo')
});

Given("eu clico em Testar conexões", () => {
    cy.get('#main > :nth-child(6) > .btn').click()
});

Then("a página é carregada com as integrações realizadas", () => {
    cy.get('.container > h1').should('contain', 'Teste de conexão com os portais')
});
