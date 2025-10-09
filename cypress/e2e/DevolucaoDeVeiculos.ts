import { Given, When, Then, Before } from "@badeball/cypress-cucumber-preprocessor";
import { Home } from "./elements";
import Gerar from "./GeradorDados";
import { Veiculos } from "./elements";
import { CadastroDeProdutos } from "./elements";

Given("que eu acessei a página home", () => {
  // Executa antes de todos os testes     
    cy.login()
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
    // cy.get('.open > .dropdown-menu > :nth-child(3) > a').click()
  });

  Given("clico em Situação", () => {
    cy.get(':nth-child(5) > .btn').click()
  });

  Given("seleciono 'Vendido'", () => {
    cy.get('.open > .dropdown-menu > :nth-child(4) > a').click()
  });

  Given("a listagem dos veículos vendidos deverá ser carregada", () => {
    cy.get('.summary').should('contain', 'Exibindo')
  });

  When("eu clico em ações", () => {
    cy.get('#dropdownMenu1').click()
  });
  
  Given("seleciono 'Estornar venda'", () => {
    cy.get('a[title="Estornar venda"]').first().click()
  });

  Given("deverá abrir um modal de confirmação 'Tem certeza?'", () => {
    cy.get('.sweet-alert').should('contain','Tem certeza?' )
  });
  
  Given("eu clico em 'sim'", () => {
    cy.get('.confirm').click()
  });
  
  Given("a venda é estornada", () => {
    cy.get('.page-title').should('contain', 'Veículos')
  });

  Given("seleciono Transferido", () => {
    cy.get('.open > .dropdown-menu > :nth-child(7) > a').click({force:true})
  });
  
  Given("seleciono 'Estornar transferencia'", () => {
  cy.get(':nth-child(1) > [wrap="no-wrap"] > .btn-group > .dropdown-menu > :nth-child(19) > a').click({force:true})

  }); 

  Given("a transferencia é estornada", () => {
    cy.get('.display-none').should('contain', 'sucesso')
  });  