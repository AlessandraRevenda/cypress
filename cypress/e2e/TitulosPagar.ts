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

Then("que eu clico no icone contas a pagar", () => {
    // cy.get('.open > .btn').click()
    // cy.get('.tabbable-custom > .nav > :nth-child(4) > a').click()
    cy.get('#extended-search-form > :nth-child(5) > .btn').click()
    cy.get('.open > .dropdown-menu > :nth-child(3) > a').click()
    // cy.get('#extended-search-form > :nth-child(5) > .btn').select('Pagar a vencer')
});

Then("seleciono todos", () => {
    // cy.get('.tabbable-custom > .nav > :nth-child(1) > a').click()
    // cy.get('.open > .dropdown-menu > :nth-child(1) > a').click()
    cy.get('#extended-search-form > :nth-child(5) > .btn').click()
    cy.get('.open > .dropdown-menu > :nth-child(1) > a').click() // select('Todos')
});

Then("deverei visualizar todos os títulos da Movimentação Contas", () => {
    cy.get('.summary').should('contain', 'Exibindo')
});

Then("seleciono Pagar vencidos", () => {
    cy.get('#extended-search-form > div:nth-child(5) > button').click()
    cy.get('.open > .dropdown-menu > :nth-child(2) > a').click()
});

Then("deverei visualizar os títulos a Pagar vencidos da Movimentação Contas", () => {
    cy.get('.summary').should('contain', 'Exibindo')
});

Then("seleciono Pagar a vencer", () => {
    cy.get('#extended-search-form > div:nth-child(5) > button').click()
    cy.get('.open > .dropdown-menu > :nth-child(3) > a').click()
});

Then("deverei visualizar os títulos Pagar a vencer da Movimentação Contas", () => {
    cy.get('.summary').should('contain', 'Exibindo')
});

Then("seleciono Pagar aberto", () => {
    cy.get('#extended-search-form > :nth-child(5) > .btn').click()
    cy.get('.open > .dropdown-menu > :nth-child(6) > a').click()
    // cy.get('.open > .dropdown-menu > :nth-child(6) > a').click()
});


Then("deverei visualizar os títulos Pagar aberto da Movimentação Contas", () => {
    cy.get('.summary').should('contain', 'Exibindo')
});

Then("seleciono o título a pagar vencido", () => {
    cy.get('#checkbox_149446').click()
});

Then("clico em novo", () => {
    cy.get('#yw0 > :nth-child(2) > .btn').click()
});

Then("abre um modal", () => {
    cy.get('#basicUpdate > .modal-dialog > .modal-content > .modal-up-view > .modal-header > .modal-title').should('contain', 'Nova Movimentação')
});

Then("preencho as informações de pagamento", () => {
    cy.get('#MovimentacaoContas_valor_titulo').type('5600')
    cy.get('.no-zindex > .select2 > .selection > .select2-selection > .select2-selection__arrow > b').click()
    cy.get('.select2-search__field').type('001.002.004.002 - LUCAS TEST{enter}')
    cy.get(':nth-child(10) > #MovimentacaoContas_descricao').type('Título de pagamentos gerado com teste automatizado por Cypress')
    cy.get('.col-md-12 > .blue').click()
});

Then("o título a Pagar vencidos da Movimentação Contas foi pago fechando o modal", function () {
    cy.contains('modal').should('not.exist')
});


Then("o título Pagar aberto da Movimentação Contas foi pago fechando o modal", function () {
    cy.contains('modal').should('not.exist')
});

Then("o título a Pagar a vencer da Movimentação Contas foi pago fechando o modal", function () {
    cy.contains('modal').should('not.exist')
});

