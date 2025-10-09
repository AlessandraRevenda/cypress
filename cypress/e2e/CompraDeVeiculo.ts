import { Given, When, Then, Before } from "@badeball/cypress-cucumber-preprocessor";
import { Home } from "./elements";
import Gerar from "./GeradorDados";
import { Veiculos } from "./elements";
import { CadastroDeProdutos } from "./elements";

Cypress.on('uncaught:exception', (err, runnable) => {
    return false
});

Given("que eu acessei a página home", () => {
    cy.login();
    cy.visit('/')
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
  
  Given("os componentes da página devem ser exibidos corretamente", () => {
    Veiculos.componentesPagVeic().should('contain', 'Dashboard')
  });

  Given("que cliquei em Veículos", () => {
    cy.get('#menuOptions > :nth-child(1) > a').click()
  });

  Given("cliquei em Empresas", () => {
    cy.get('.col-md-12 > :nth-child(3) > .btn').click()
  });

  Given("seleciono 'Loja Car Exclusive'", () => {
    cy.get('.open > .dropdown-menu > :nth-child(2) > a').click()
    // cy.get('.open > .dropdown-menu > :nth-child(3) > a').select('Loja Car Exclusive')
    // cy.get('.open > .dropdown-menu > :nth-child(3) > a').click()
  });

  Given("clico em Situação", () => {
    cy.get(':nth-child(5) > .btn').click({force:true})
  });

  Given("seleciono 'Cadastrado'", () => {
    cy.get('.open > .dropdown-menu > :nth-child(2) > a').click()
  });
  
  Given("a listagem dos veículos cadastrados deverá ser carregada", () => {
    cy.get('.summary').should('contain', 'Exibindo')
  });

  When("eu clico em ações", () => {
    cy.get('#dropdownMenu1').click()
  });

  When("seleciono Gerar nota fiscal", () => {
    cy.contains('Gerar nota fiscal').click()
  });
  

  Then("deverá abrir um modal de confirmação Preencher nota fiscal", () => {
    cy.contains('Preencher nota fiscal').should('be.visible')
  });  

  When("eu seleciono compra", () => {
    cy.get('#nfe_tipo_gerar_nfe').select('Compra')
  });  
  
  When("clico em preencher", () => {
    cy.get('#vehicle-save').click()
  });
  
  Then("abrirá uma nota fiscal de compra", () => {
    cy.contains('Cabeçalho da Nota').should('be.visible')
  });  

  Given("eu preencho as informações corretamente", () => {
    cy.get('#NfeNota_nfe_observacao').type('Nota Fiscal preenchida por teste automatizado com Cypress')
    cy.get('#NfeNota_nfe_pess_nome').type('Teste Automatizado da Silva Cypress')
    cy.get('.ac_over').click({force:true})
    cy.get('#NfeNota_nfe_endr_cep_cli').click()
    cy.get('#NfeNota_nfe_endr_cep_cli').type('088330266')
    cy.get('#NfeNota_nfe_endr_nome_cli').type('Rua Teste Cypress')
    cy.get('#NfeNota_nfe_esta_cod_cli').select('SC')
    cy.get('#NfeNota_nfe_endr_numero_cli').type('10')
    cy.get('#NfeNota_nfe_endr_bairro_cli').type('Centro')
    cy.get('#NfeNota_nfe_cida_cod_cli').select('7897')
    cy.get('#NfeNota_id_serie').select('92')
});
  
Given("clico em salvar e transferir", () => {
    cy.get('#sendButton').click()
  });