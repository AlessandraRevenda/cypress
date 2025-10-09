import { Given, When, Then, Before } from "@badeball/cypress-cucumber-preprocessor";
import { Home } from "./elements";

Given("que eu acessei a página home", () => {
    // Executa antes de todos os testes
    cy.login()
    cy.visit('/')
});

Then("os componentes da página foram exibidos corretamente", () => {
    Home.assistaVideo().should('contain', 'Assista ao vídeo')
});

Given("eu clico no icone menu",  () => {
    Home.botaoMenu().click()
});

Given("deverei visualizar o icone estoque",  () => {
    cy.get('#menuHeader40').should('exist')
});


Given("digito no campo pesuisável estoque",  () => {
    cy.get('#filtro-nome').type('estoque')
});


Given("que eu clico no icone estoque",  () => {
    cy.get('#menuHeader40').click()
});


Then("deverei visualizar todas as funcionalidades do estoque", () => {
    Home.menuLateral().should('contain', 'Home')
});

Given("clico em entrada de estoque",  () => {
    cy.get(':nth-child(8) > #espande > :nth-child(4) > a').click()
    // cy.get(':nth-child(8) > #espande > :nth-child(3) > a').click()
    // cy.get(':nth-child(6) > #espande > :nth-child(3) > a').click()
    // cy.get(':nth-child(8) > #espande > :nth-child(3) > a').click()
});

Then("deverei visualizar uma ficha de inclusão de entrada", () => {
    cy.get('.page-title').should('contain', 'Incluir entrada')
});

Then("visualizei uma ficha de inclusão de entrada", () => {
    cy.get('.page-title').should('contain', 'Incluir entrada')
});

Given("eu preencher as informações de entrada corretamente",  () => {
    cy.get('#Compras_id_filial').select('Loja Car Exclusive')
    cy.get('#Veiculos_veic_tipo_0').click()
    cy.get('#Compras_veic_nome').click()
    cy.wait(2000)
    cy.get('#Compras_veic_nome').type('Jeep')
    cy.get('.ac_over').click()
    cy.get('#Compras_clie_nome').type('Teste Automatizado da Silva Cypress')
    cy.get('.ac_over').click()
    cy.get('#Compras_clie_nome_doc').click()
    cy.get('#Compras_clie_nome_doc').type('Teste Automatizado da Silva Cypress')
    cy.get('#Compras_clie_nome').click()
    cy.get('#Compras_clie_nome').type('Teste Automatizado da Silva Cypress')
    cy.get('.ac_over').click()
    cy.get('#Compras_clie_nome_doc').type('junior')
    cy.get('.ac_over').click()
    cy.get('#Compras_id_canal').select('LOJA')
    cy.get('#Veiculos_veic_valorcompra').type('5000000')
    cy.get('#Veiculos_veic_valorfinal').type('15000000')
    cy.get('#Compras_observacao_interna').type('Entrada de Estoque criada com teste Automatizado por Cypress')
    
});

Given("clicar em salvar",  () => {
    cy.get('.col-md-offset-3 > .blue').click()

});

Then("deverei visualizar uma mensagem Dados de entrada alterados com sucesso", () => {
    cy.get('.display-none > h4').should('contain', 'Dados de entrada alterados com sucesso')
});




