import { Given, When, Then, Before } from "@badeball/cypress-cucumber-preprocessor";

Given("que acessei o sistema", () => {
    // Executa antes de todos os testes
    cy.login();
    cy.visit('/')
  });
  
  Given("que eu clico em menu",  () => {
    cy.get('.hidden-sm').click()
    // Home.botaoMenu().click()
});    

Then("a página é carregada",  () => {
    cy.get('.summary').contains('Exibindo')
});

Given("digito usuários no campo de pesquisa",  () => {
    cy.get('#filtro-nome').type('usuarios')
});

Given("clico em usuários",  () => {
    cy.get(':nth-child(5) > #espande > :nth-child(20) > a').click()
    // cy.get(':nth-child(19) > a')
    // cy.get(':nth-child(5) > #espande > :nth-child(20) > a').click()
    // cy.get(':nth-child(19) > a').click()
    // cy.get(':nth-child(2) > #espande > :nth-child(13) > a').click()
    // cy.get(':nth-child(5) > #espande > :nth-child(20) > a').click()
});

Then("deverei visualizar a listagem de usuários", () => {
    cy.get('.summary').should('contain', 'Exibindo')
});

Then("a página é carregada",  () => {
    cy.get('.summary').contains('Exibindo')
});    

Given("eu clico em novo",  () => {
    cy.get('#yw0 > :nth-child(2) > .btn').click()
    // cy.get(':nth-child(19) > a').click()
    // cy.get('#yw0 > :nth-child(2) > .btn').click()
});   

Then("deverei visualizar um formmulário para cadastro de novos usuários", () => {
    cy.get('#usuarios-form > :nth-child(2)').should('contain', 'Dados')
});

Given("eu digitar o nome {string}", (texto:string) =>  {
    cy.get('#Pessoas_pess_nome').invoke('val',texto)
});

Given("digitar o email {string}", (texto:string)   => {
    cy.get('#Usuarios_usua_email').type(texto)
});

Given("digitar o senha {string}", (texto:string)   => {
    cy.get('#senha').type(texto)
});

Given("digitar no campo observação {string}", (texto:string)   => {
    cy.get('#Usuarios_usua_observacao').type(texto)
});

When("clico em salvar",  () => {
    cy.get('[value="Salvar"]').click()    
});

Then("a página de perfil será exibida com a mensagem: {string}", function (string) {
    return "pending";    
});
  
