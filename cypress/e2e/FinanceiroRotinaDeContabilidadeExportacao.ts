import { Given, When, Then, Before } from "@badeball/cypress-cucumber-preprocessor";
import { Home } from "./elements";

Given("que eu acessei a página home", () => {
  // Executa antes de todos os testes
  cy.login()
  cy.visit('/')
});

Then("os componentes da página devem ser exibidos corretamente", () => {
  Home.assistaVideo().should('contain', 'Assista ao vídeo')
});


Given("que eu cliquei no menu",  () => {
    Home.botaoMenu().click()
  });

Given("digito no campo pesquisável Financeiro",  () => {
    cy.get('#filtro-nome').type('Financeiro')

});

Given("clico em pesquisar",  () => {
    cy.get('#filtro-nome').click()

});


Given("clico em Financeiro",  () => {
    cy.get('#menuHeader45').click()

});

Then("deverá aparecer a listagem do Financeiro", () => {
    cy.get('#mnu').should('contain', 'Comissões')
  });

  Given("que eu cliquei no icone Financeiro",  () => {
    cy.get('#menuOptions > :nth-child(3) > a').click()

});

Given("eu clico em ações",  () => {
  cy.get('#btn-acoes-em-massa').click({force:true})

});
 
Then("deverei visualizar um modal contendo itens para exportação", () => {
  cy.get('.open > .dropdown-menu').should('contain', 'XLSX')
});



Given("eu clico em exportar XLSX",  () => {
  cy.get('.open > .dropdown-menu > :nth-child(8) > a').click({force:true})

});

Then("deverei visualizar o download do arquivo no meu computador", () => {
  // cy.get('.open > .dropdown-menu').should('contain', 'XLSX')
});


Given("eu clico em exportar XLSX CONTÁBIL",  () => {
  cy.get('.open > .dropdown-menu > :nth-child(9) > a').click({force:true})

});


Given("abre um modal para confirmação de data", () => {
  cy.get('#modal-xls-contabil').should('contain', 'Exportação de titulos contábeis')
});


Given("eu clico em gerar",  () => {
  cy.get('#modal-xls-contabil > .modal-dialog > .modal-content > .modal-body > .form-horizontal > .form-actions > .blue').click({force:true})

});


Given("eu clico em exportar XLSX PLANO DE CONTAS",  () => {
  cy.get('.open > .dropdown-menu > :nth-child(10) > a').click()

});

Given("abre um modal para confirmação de data da exportação", () => {
  cy.get('#modal-xls-plano-contas').should('contain', 'Exportar XLSX plano de contas')
});

