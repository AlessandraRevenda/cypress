// cypress/e2e/login.ts -- login.steps.ts
import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import { Login } from "./elements"; // Caminho para 'elements'

// o Cypress.on('uncaught:exception') e
// o stubbing do grecaptcha devem estao no cypress/support/e2e.js (ou index.js)

// Contexto:
Given("que eu acessei a página de login", () => {
    // baseUrl configurada em cypress.config.ts
    cy.visit('/')
});

// Ações
When("eu digitar o EMAIL {string}", (email: string) => {
    Login.campoEmail().invoke('val', email);
});

When("a senha {string}", (senha: string) => {
    Login.campoSenha().invoke('val', senha);
});

When("clico em entrar", () => {
    Login.botaoEntrar().click();
});

When("eu clicar em esqueci minha senha", () => {
    Login.botaoEsqueciSenha().click();
});

// Verificações (Então)
Then("a página de perfil será exibida com a mensagem: {string}", (mensagem: string) => {
    Login.tituloPagina().should('be.visible');
    // Se a mensagem variar (ex: "Olá, [nome_do_usuario]"), usar cy.contains(mensagem)
    // Se for fixa "VOCÊ ESTÁ EM AMBIENTE DE HOMOLOGAÇÃO", deixar cy.contains('VOCÊ ESTÁ EM AMBIENTE DE HOMOLOGAÇÃO')
    cy.contains(mensagem); // Usando a variável 'mensagem' do cenário
});

Then("a página deve exibir a mensagem: {string}", (mensagem: string) => {
    cy.get('.text-danger').should('be.visible').and('contain', mensagem);
});

Then("a página deverá ser carregada", () => {
    cy.url().should('include', '/site/forgottenPassword');
});
