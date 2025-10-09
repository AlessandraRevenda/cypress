import { Given, When, Then, Before } from "@badeball/cypress-cucumber-preprocessor";
import { Home } from "./elements";
import { Veiculos } from "./elements";
import { Clientes } from "./elements";
import { CadastroDeProdutos } from "./elements";

Given("que eu acessei a página home", () => {
  // Executa antes de todos os testes
  cy.login();
  cy.visit("/")
});


Then("os componentes da página devem ser exibidos corretamente", () => {
    Home.assistaVideo().should('contain', 'Assista ao vídeo')
  });


Given("que eu cliquei no menu",  () => {
    Home.botaoMenu().click()
  });


  Given("digitei no campo pesquisável Configurações do Site",  () => {
    cy.get('#filtro-nome').type('Config')
  });


  When("eu clico em Configurações do Site",  () => {
    cy.get(':nth-child(12) > #espande > :nth-child(1) > a').click()
  });
  
  Then("deverei visualizar a página de configuração do site", () => {
    cy.get('.page-title').should('exist')
  });



  When("eu clico em Whatsapp",  () => {
    cy.get('#tab_configuration > :nth-child(2) > a').click()
  });
  
  Then("a tela deverá ser carregada com as informações do Whatsapp", () => {
    cy.get('#tab_confwhatsapp > .form-section').should('exist')
  });

  
  Given("eu clico em Endereços",  () => {
    cy.get('#tab_configuration > :nth-child(3) > a').click()
  });
  

  Then("a tela deverá ser carregada com as informações do Endereços", () => {
    cy.get('#tab_confwhatsapp > .form-section').should('exist')
  });


  Given("eu clico em Banners Desktop",  () => {
    cy.get('#tab_configuration > :nth-child(4) > a').click()
  });
  

  Then("a tela deverá ser carregada com as informações do Banners Desktop", () => {
    cy.get('#tab_confwhatsapp > .form-section').should('exist')
  });
 

  Given("eu clico em Banners Mobile",  () => {
    cy.get('#tab_configuration > :nth-child(5) > a').click()
  });



  Then("a tela deverá ser carregada com as informações do Banners Mobile", () => {
    cy.get('#tab_confwhatsapp > .form-section').should('exist')
  });


  
  Given("eu clico em Shopping",  () => {
    cy.get('#tab_configuration > :nth-child(6) > a').click()
  });



  Then("a tela deverá ser carregada com as informações do Shopping", () => {
    cy.get('#tab_confwhatsapp > .form-section').should('exist')
  });




Given("eu clico em Depoiementos",  () => {
    cy.get('#tab_configuration > :nth-child(7) > a').click()
  });



  Then("a tela deverá ser carregada com as informações dos Depoiementos", () => {
    cy.get('#tab_confwhatsapp > .form-section').should('exist')
  });