import { Given, When, Then, Before } from "@badeball/cypress-cucumber-preprocessor";
import { Home } from "./elements";
import { Veiculos } from "./elements";
import { Clientes } from "./elements";
import { get } from "cypress/types/lodash";

Given("que eu acessei a página home", () => {
  // Executa antes de todos os testes
  cy.login();
  cy.visit('/')
});

Then("os componentes da página devem ser exibidos corretamente", () => {
  cy.wait(2000)
  //cy.get('[data-video-title="Pesquisar Veículos"]')
  Home.assistaVideo().should('contain', 'Assista ao vídeo')
});

Given("que eu clico no ícone veículos", () => {
  Veiculos.iconeVeiculos().click()
});

Given("a página de veículos é carregada", () => {
  Veiculos.tituloPaginaVeic().should('contain', 'Veículos')
});

Then("é possível visualizar o item marcador na listagem dos veículos", () => {
  cy.get('#veiculos-grid_cflag_id').should('contain', 'Marcador')
});

Given("eu clico em marcador", () => {  
  cy.get('.odd').contains('Marcador').click({force:true})
});

Given("abre um modal para inserção de um novo marcador", () => {  
  cy.get('.summary').should('contain', 'Exibindo')
  
});

Given("eu digito {string}", (texto: string) => {
  cy.get('#Flag_description').type(texto)
});


Given("clico em salvar", () => {
  cy.get(':nth-child(2) > .blue').click()
});

Given("um novo marcador é criado", () => {  
  cy.get('#modal-up-flags > .modal-body').should('contain', 'Marc teste com Cypress')
  
});

Given("eu edito {string}", (texto: string) => {
  cy.get('#Flag_description').type(texto)
});


Given("clico em fechar", () => {
  cy.get('#modal-flags > .modal-dialog > .modal-content > .modal-footer > .btn').click()
});


Given("clico em excluir", () => {
  cy.get(':nth-child(2) > [nowrap="nowrap"] > [title="Excluir"]').click()
});

Given("clico em sim", () => {
  cy.get('.confirm').click()
});

Given("clico em editar", () => {
  cy.get(':nth-child(15) > [nowrap="nowrap"] > [title="Editar"] > .fa').click()
});

Given("edito {string}", (texto: string) => {
  cy.get('#Flag_description').click()
  cy.get('#Flag_description').type(texto)
});

Given("clico na cor azul", () => {
  cy.get('[title="#4986e7"]').click()
});

Given("que eu clico no ícone clientes",  () => {
  Clientes.clientes().click()
  cy.wait(2000)
});

Given("a página de clientes é carregada", () => {  
  cy.get('.page-title').should('contain', 'Clientes')
});

Given("é possível visualizar o item marcador na listagem dos clientes", () => {  
  cy.get(':nth-child(1) > :nth-child(11) > .btn-group > .btn').should('contain', 'Marcador')
});

Given("que eu clico em marcador", () => {
  cy.get(':nth-child(2) > :nth-child(11) > .btn-group > .btn > .fa').click()
});

Given("que eu clico no ícone financeiro", () => {
  cy.get('#menuOptions > :nth-child(3) > a').click()
});


Given("a página de listagem financeira é carregada", () => {  
  cy.get('.page-title').should('contain', 'Movimentação Contas')
});


Given("é possível visualizar o item marcador na listagem financeira", () => {  
  cy.get(':nth-child(1) > :nth-child(11) > .btn-group > .btn').should('contain', 'Marcador')
});

Given("que eu clico no ícone avaliações", () => {
  cy.get('#menuOptions > :nth-child(5) > a').click()
});

Given("a página de avaliações é carregada", () => {  
  cy.get('.page-title').should('contain', 'Avaliação')
});


Given("é possível visualizar o item marcador na listagem de avaliações", () => {  
  cy.contains('contains, Marcador')
  cy.get(':nth-child(1) > :nth-child(11) > .btn-group > .btn').should('contain', 'Marcador')
});


