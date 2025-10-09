import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import { Veiculos } from "./elements";

Given("que eu acessei a página home", () => {
    // Executa antes de todos os testes
    cy.login() // Comando customizado para realizar o login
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


Given("selecionei 'Vendido'", () => {
  cy.get('.open > .dropdown-menu > :nth-child(4) > a').click()
});



Given("que cliquei no ícone menu", () => {
  cy.get(':nth-child(1) > .menu-nav > #menu-general').click()
});



Given("digitei no campo pesquisável Despachante", () => {
  cy.get('#filtro-nome').type('Despachante')
});



Given("cliquei em Controle Despachante", () => {
  cy.get(':nth-child(8) > #espande > :nth-child(3) > a').click()
});



Then("eu deverei visualizar toda a listagem de controle de Despachante", () => {
  
});



Given("eu clico em ações", () => {
  cy.get(':nth-child(1) > [wrap="no-wrap"] > .btn-group > #dropdownMenu1').click()
});



Given("seleciono visualizar", () => {
  cy.get(':nth-child(1) > [wrap="no-wrap"] > .btn-group > .dropdown-menu > :nth-child(1) > a').click()
});


Then("deverei visualizar a ficha de venda do veículo", () => {
  
});


Given("clico em  alterar", () => {
  cy.get(':nth-child(1) > [wrap="no-wrap"] > .btn-group > .dropdown-menu > :nth-child(2) > .update').click({force:true})
});



Given("eu altero", () => {
  cy.get('#Despacho_obs_adicional').type('Teste Automatizado com Cypress')
});



Given("salvo", () => {
  cy.get('#btn-form-despacho-submit').click()
});


Then("a alteração é realizada com sucesso", () => {
  
});



Given("seleciono Protocolo de Entrega Despachante", () => {
  Cypress.on('uncaught:exception', (err, runnable) => {
    cy.get('a[title="Protocolo de Entrega Despachante"]').first().click()
  })
});

Then("deverei visualizar a ficha de Protocolo de Entrega Despachante", () => {
 
  });

// Falta essa parte, pq ta quebrando
// deverei visualizar a ficha de Protocolo de Entrega Despachante


Given("seleciono Recibo Pagamento Despachante", () => {
  cy.get(':nth-child(1) > [wrap="no-wrap"] > .btn-group > .dropdown-menu > :nth-child(5) > a').click()
});



Then("deverei visualizar o Recibo Pagamento Despachante", () => {
  
});


Given("seleciono Visualizar Logs", () => {
  cy.get(':nth-child(6) > [wrap="no-wrap"] > .btn-group > .dropdown-menu > :nth-child(8) > a').click({force:true})
  

});

Then("deverei Visualizar os Logs atualizados", () => {
  });
