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

Given("que eu cliquei no menu",  () => {
    Home.botaoMenu().click()
  });

  Given("digito no campo pesquisável Comissão",  () => {
    cy.get('#filtro-nome').type('Comiss')
  });

  Given("deverá aparecer a opção Comissões",  () => {
    cy.get('#mnu').contains('Comissões')
  });

  // Given("eu clico em Financeiro",  () => {
  //   cy.get('#menuHeader45').click()
  // });


  Given("depois em Comissões",  () => {
    cy.get(':nth-child(10) > #espande > :nth-child(1) > a').click()
    // cy.get(':nth-child(10) > #espande > :nth-child(1) > a').click()
    // cy.get(':nth-child(9) > #espande > :nth-child(1) > a').click()
    
  });
  

  Given("a página é carregada mostrando as comissões do Financeiro",  () => {
    cy.get('.filter-title').contains('Filtros')
  });

  Given("eu clico em mês passado",  () => {
    cy.get('.radio-quick-filter').contains('Mês passado').click()
  });
  
  Given("clico em aplicar filtro",  () => {
    cy.get('.filter-actions--apply > .q-btn__content').click()
  });
  

  Given("a página é carregada mostrando todas comissões do Financeiro do mês passado",  () => {
    cy.get('.table-subtitle-header').contains('Total de registros')
  });

  
  Given("eu clico em mês anterior",  () => {
    cy.get('.radio-quick-filter').contains('Mês anterior').click()
  });
  
  Given("a página é carregada mostrando todas comissões do Financeiro do mês anterior",  () => {
    cy.get('.table-subtitle-header').contains('Total de registros')
  });
  

  Given("eu clico em 1 teste",  () => {
    cy.get(':nth-child(1) > .q-checkbox > .q-checkbox__inner > .q-checkbox__bg').click()
  });
  
  Then("a página é carregada mostrando todas comissões do vendedor", () => {
    cy.get('.table-subtitle-header').contains('Total de registros')
  });

  Given("eu clico em Adaliton Jose",  () => {
    cy.get(':nth-child(2) > .q-checkbox > .q-checkbox__inner').click()
  });
  
  