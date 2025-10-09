import { Given, When, Then, Before } from "@badeball/cypress-cucumber-preprocessor";
import { Home } from "./elements";

function numeroAleatorio(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }
  
  function selecionarOpcaoAleatoria(selector: string, isSelect: boolean = true): void {
    cy.get(selector).should('exist').then((listing) => {
      if(0<listing.length){
      const randomNumber = numeroAleatorio(1, listing.length - 1);
      cy.get(selector).eq(randomNumber).should('exist').then(($element) => {
        const text = $element.text().trim();
        if (isSelect) {
          // Para select > option
          const selectId = selector.split('>')[0].trim();
          cy.get(selectId).select(text, { force: true });
        } else {
          // Para ul > li
          cy.wrap($element).scrollIntoView().click({ force: true });
        }
      });
    }});
  }
  
  function OpcaoAleatoria(id: string, isSelect = true): void {
    const by = isSelect ? `${id} > option` : `${id} > li`;
    cy.wait(1000);
    selecionarOpcaoAleatoria(by, isSelect);
  }

Given("que eu acessei a página home", () => {
    // Executa antes de todos os testes
    cy.login()
    cy.visit('/')
});

Then("os componentes da página foram exibidos corretamente", () => {
    Home.assistaVideo().should('contain', 'Assista ao vídeo')
});

Given("eu clico no icone financeiro",  () => {
    cy.get('#menuOptions > :nth-child(3) > a').click()
});

Then("deverei visualizar listagem contendo Movimentação Contas", () => {
    cy.get('.page-title').should('contain', 'Movimentação Contas')
});

Then("que eu clico em contas a receber", () => {
    // cy.get('.tabbable-custom > .nav > :nth-child(2) > a').click()
    cy.get('#extended-search-form > :nth-child(5) > .btn').click()
    // cy.get('.open > .btn').click()
});

Then("seleciono todos", () => {
    cy.get('.active > a').click()
});

Then("deverei visualizar todos os títulos da Movimentação Contas", () => {
    cy.get('.summary').should('contain', 'Exibindo')
});

Then("seleciono Receber vencido", () => {
    cy.get('.open > .dropdown-menu > :nth-child(4) > a').click()
});

Then("deverei visualizar os títulos a Receber vencidos da Movimentação Contas", () => {
    cy.get('.summary').should('contain', 'Exibindo')
});

Then("seleciono Receber a vencer", () => {
    cy.get('.open > .dropdown-menu > :nth-child(5) > a').click()
});

Then("deverei visualizar os títulos Receber a vencer da Movimentação Contas", () => {
    cy.get('.summary').should('contain', 'Exibindo')
});

Then("seleciono Receber abertos", () => {
    cy.get('.open > .dropdown-menu > :nth-child(7) > a').click()
});


Then("deverei visualizar os títulos Receber abertos da Movimentação Contas", () => {
    cy.get('.summary').should('contain', 'Exibindo')
});

Then("seleciono o título a Receber vencido", () => {
    cy.get('#checkbox_198952').click()
});

Then("clico em novo", () => {
    cy.get('#yw0 > :nth-child(2) > .btn').click()
});

Then("abre um modal", () => {
    cy.get('#basicUpdate > .modal-dialog > .modal-content > .modal-up-view > .modal-header > .modal-title').should('contain', 'Nova Movimentação')
});

Then("preencho as informações de recebimento", () => {
    cy.get(':nth-child(1) > #MovimentacaoContas_tipo_movimento').select('Receber')
    cy.get('#MovimentacaoContas_valor_titulo').type('5600')
    cy.get('.no-zindex > .select2 > .selection > .select2-selection > .select2-selection__arrow > b').click()
    cy.get('.select2-search__field').type('003.003.004.002 - TESTEZINHO{enter}')
    cy.get(':nth-child(10) > #MovimentacaoContas_descricao').type('Título de recebíveis gerado com teste automatizado por Cypress')
    cy.get('.col-md-12 > .blue').click()
});

Then("o título a Receber vencido da Movimentação Contas foi recebido fechando o modal", function () {
    cy.contains('modal').should('not.exist')
});

Then("o título Receber a vencer da Movimentação Contas foi recebido fechando o modal", function () {
    cy.contains('modal').should('not.exist')
});

Then("o título Receber abertos da Movimentação Contas foi recebido fechando o modal", function () {
    cy.contains('modal').should('not.exist')
});