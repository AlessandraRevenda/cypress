import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import Gerar from "./GeradorDados";
import { CadastroDeProdutos } from "./elements";

Given("que eu acessei a página home", () => {
  // Executa antes de todos os testes
  cy.login();
  cy.visit("/")
});

Given("os componentes da página devem ser exibidos corretamente", () => {
  cy.wait(8)
  CadastroDeProdutos.componentesPagina().should('contain', 'Dashboard')
});


When("eu clico no ícone veículos", () => {
  cy.get('#menuOptions > :nth-child(1) > a > .fa').click()
  cy.wait(6)
});


When("que eu clico no ícone veículos", () => {
  cy.get('#menuOptions > :nth-child(1) > a > .fa').click()
  cy.wait(6)
});

Then("deverei visualizar toda a listagem de veículos", () => {
  cy.get('.summary').should('contain', 'Exibindo')
});

Then("deverei visualizar toda a listagem de veículos cadastrados", () => {
  cy.get('.summary').should('contain', 'Exibindo')
});

Then("visualizei toda a listagem de veículos cadastrados", () => {
  cy.get('.summary').should('contain', 'Exibindo')
});


Given("eu clico no veículo cadastrado", () => {
  cy.get('tr > :nth-child(5) > a').first().click()
  cy.wait(1000)
});


Then("abre um modal para inserção de informações", () => {
  cy.get('.modal-wide > :nth-child(1) > #modal-up-view > .modal-header').should('contain', 'Dados')
  // cy.get('#basic > .modal-dialog > .modal-content > #modal-up-view > .modal-header > .modal-title').should('contain', 'Dados')
});


Given("eu clico em mídia", () => {
  cy.get('#focus-here > :nth-child(5) > a').click({ force: true })
  // cy.get('#tab-4">Mídias</a>').click({force:true})
  //  cy.get('#focus-here > :nth-child(5) > a').dblclick({force:true})
});


Then("a tela é carregada", () => {
  cy.get('#tab-4 > :nth-child(5)').should('contain', 'Fotos')
  // cy.get('.title > h4').should('contain', 'Fotos')
});


Then("as imagens poderão ser inclusas com sucesso", () => {
  cy.get('#buttonReprocess').should('contain', 'Recarregar')
});


Given("eu clico em importar da galeria", () => {
  cy.get("#photouploadVehicle").click({ force: true })
  cy.wait(1000)
  // cy.get('#tab-4 > :nth-child(5)').click()
  // cy.get('#photouploadVehicle').click()
  // cy.get('*[id^="fileupload-"]').click()
});

When("eu adicono arquivos de mídias", () => {
  cy.get('#photouploadVehicle').selectFile(`cypress/support/teste.png`, { force: true })
});

When("salvo", function () {
  cy.get("#saveOrder").click({ force: true })
});

Then("as imagens foram inclusas com sucesso", function () {
  cy.get('#successVehiclePhotos').first().click()
  // cy.get('[id^="liImg"] > [style="cursor:pointer;"] > .fa-trash').first().click()
  // cy.get(".confirm").click()
});


Then("deverei visualizar as midias inclusas com sucesso", function () {
  // cy.get(':nth-child(36) > [data-layer="Content"]').should('contain','Fotos')
  // cy.get('#image-box').should('contain','Fotos')
  // cy.get('#image-box').should('contain','Foto principal')
  cy.get('#firstImageInfo').should('contain', 'Foto Principal')
});


Given("clico em baixar", () => {
  cy.get('.fa-download').then($el => {
    if ($el.is(':visible')) {
      cy.get('.fa-download').first().click()
    }})
});

Then("a mídia é baixada com sucesso", function () {

});

Given("eu clico em excluir todas as mídias", () => {
  cy.wait(1000)
  cy.get('#button-image-delete-all').then($el => {
    if ($el.is(':visible')) {
      cy.get('#button-image-delete-all').click()
  }})
});


Given("clico em confirmar no modal aberto", () => {
  cy.wait(1000)
  cy.get('.confirm').dblclick()
  cy.wait(1000)
});


Then("as midias são excluídas com sucesso", function () {

});


// cy.get('#import-audio')