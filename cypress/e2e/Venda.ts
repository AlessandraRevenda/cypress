import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import { Veiculos } from "./elements";

Given("que eu acessei a página home", () => {
    // Executa antes de todos os testes
    cy.visit('/')
});

  Given("os componentes da página devem ser exibidos corretamente", () => {
  cy.get('.alert').should('contain', 'HOMOLOGAÇÃO')
});
  Given("eu clico no ícone veículos", () => {
    Veiculos.iconeVeiculos().click()
});

  Given("a página de veículos é carregada", () => {
    Veiculos.tituloPaginaVeic().should('contain', 'Veículos')
});
  
  Then("eu deverei visualizar toda a listagem de veículos", () => {
    Veiculos.listagemVeic().should('contain', 'Exibindo')
});

Given("que cliquei em Situação", () => {
  cy.get(':nth-child(5) > .btn').click()
});

Given("selecionei 'Pre-venda'", () => {
  cy.get('.open > .dropdown-menu > :nth-child(8) > a').click({force:true})
});


  Given("que cliquei em ações", () => {
    cy.get('#dropdownMenu1').click()
});
  
  Given("cliquei em  'Liberar Pre-Venda'", () => {
    cy.get('a[title="Liberar Pré-venda"').first().click()
});



Given("abrir o modal de confirmação", () => {
        cy.get('.sweet-alert').should('contain', 'Tem certeza?')
});

Given("eu clicar em 'SIM'", () => {
    cy.get('.confirm').click()
});
  
Given("o modal deverá sumir", () => {
    cy.get('.sweet-alert').should('not.be.visible', 'Tem certeza?')
});
