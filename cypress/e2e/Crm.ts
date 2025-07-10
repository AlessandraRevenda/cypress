import { Given, When, Then, Before } from "@badeball/cypress-cucumber-preprocessor";
import { Home } from "./elements";
import { Veiculos } from "./elements";
import { Clientes } from "./elements";
import { CadastroDeProdutos } from "./elements";

Given("que eu acessei a página home", () => {
  // Executa antes de todos os testes
  cy.login(); // <---
  cy.visit('https://hml.revendamais.com.br/application/index.php/home/main');
});

Then("os componentes da página devem ser exibidos corretamente", () => {
  Home.assistaVideo().should('contain', 'Assista ao vídeo')
});

Given("que eu clico no ícone CRM",  () => {
  cy.get('#menuOptions > :nth-child(7) > a').click()
});

Given("a página é carregada com a listagem do CRM",  () => {
  //cy.get('.summary').should('contain','resultados')
});

Given("eu clico em Incluir",  () => {
  //cy.get('.hidden-sm > .btn-success').click()
});

Given("abre um modal para inserção de informações",  () => {
  //cy.get('.box-tab-interaction > .nav').should('contain','Detalhes')
});

//Given("eu preencho as informações",  () => {
  //cy.get('#new_lead').type('Teste com Cypress')
  //cy.get('#Lead_client_name').type('Teste da Silva Cypress')
  //cy.get('#Lead_clie_email').type('testeautomatizadocomcypress@gmail.com')
  //cy.get('#Lead_clie_fone').type('2100-1234')
  //cy.get('#Lead_clie_celular').type('9999-0000')
//});

Given("clico em salvar",  () => {
  //cy.get('#save_lead').click({force:true})
});

Given("a inclusão foi realizada com sucesso",  () => {
  //cy.get('.box-tab-interaction > .nav').should('contain','Detalhes')
});

Given("clico no cliente 'Teste com Cypress'",  () => {
  // cy.get('#lead_id_ 409229').click()
  // cy.get('#lead_id_8090915').click()
  // cy.get('#lead_id_6928343').click({force:true})
  cy.get('.title').first().click({force:true})
  // cy.get('#leads-grid > table').get('.title').click()
  cy.wait(2000)
});

Given("abre um modal com informações do cliente",  () => {
  // cy.get('#editleadclick').should('contain','Teste automatizado com Cypress')
  // cy.get('.box-tab-interaction > .nav').should('contain', 'Detalhes')
  // cy.get('#panel-clientes > .panel-title > a').should('Detalhes')
  cy.get('.box-tab-interaction > .nav').should('contain','Detalhes')
  cy.get('#panel-clientes > .panel-title > a')
});

Given("clico em remover",  () => {
  // cy.get('.btn-link')
  cy.get('.btn-group > :nth-child(2) > .btn > .fa').click({force:true})
  
});

Given("clico em sim",  () => {
  cy.get('.confirm').click()
});

Given("então o cliente é removido com sucesso",  () => {
  cy.get('.box-tab-interaction > .nav').should('contain','Detalhes')
});


Given("clico em ações",  () => {
  cy.get('#dropdownMenu1 > .fa').click({force:true})
});

Given("clico em excluir",  () => {
  // cy.get('.fa fa-trash-o text-danger fa-fw').click({force:true})
  // cy.get('.fa fa-trash-o text-danger fa-fw').select('Excluir')
  
});
