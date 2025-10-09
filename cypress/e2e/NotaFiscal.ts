import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import { Veiculos } from "./elements";
import { faker, fakerID_ID } from '@faker-js/faker';
import Gerar from './GeradorDados';

//Cypress.on('uncaught:exception', (err, runnable) => {
//  return false
//})

Given("que eu acessei a página home", () => {
    // Executa antes de todos os testes
    cy.login();
    cy.visit('/')
  });

  Given("eu clico no ícone veículos", () => {
    Veiculos.iconeVeiculos().click()
  });
  
  Given("a página de veículos é carregada", () => {
    cy.wait(1000)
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
    //cy.get('.open > .dropdown-menu > :nth-child(2) > a').click()
    cy.get('.open > .dropdown-menu').contains('Loja Car Exclusive').click()
  });

  Given("clico em Situação", () => {
    cy.get(':nth-child(5) > .btn').click()
  });
  
  Given("seleciono 'Vendido'", () => {
    cy.get('.open > .dropdown-menu > :nth-child(4) > a').click()
  });


  Given("a listagem deverá ser carregada", () => {
    cy.get('.summary').should('contain', 'Exibindo')
  });
  
  Given("que cliquei em ações", () => {
    cy.get(':nth-child(34) > [wrap="no-wrap"] > .btn-group > #dropdownMenu1').click()
});

Given("selecionei 'Gerar nota fiscal'", () => {
    cy.get(':nth-child(34) > [wrap="no-wrap"] > .btn-group > .dropdown-menu > :nth-child(5) > a').click()
});

Given("abrir um modal Preencher Nota Fiscal", () => {
    cy.get('#modal_dealer_interaction_content > .modal-header').should('contain', 'Preencher nota fiscal')
  });

  Given("eu clicar selecione", () => {
    cy.wait(4000)
    cy.get('#nfe_tipo_gerar_nfe').select('Venda')
    
  });

  Given("clicar em Preencher", () => {
    cy.get('#vehicle-save').click()

  });

  Given("deverá abrir um nota fiscal para ser preenchida", () => {
    cy.get('.page-title').should('contain', 'Emitir Nota Fiscal')
  });

  Given("eu prencho todas as informações", () => {
    cy.wait(2000)
    cy.get('#NfeNota_nat_ope_cod').select('Venda')
    cy.get('#NfeNota_nfe_observacao').type('Nota Fiscal preenchida por teste automatizado com Cypress')
    cy.get('#NfeNota_nfe_pess_nome').clear()
    cy.get('#NfeNota_nfe_pess_nome').type('Teste Automatizado Da Silva Cypress')
    cy.get('#NfeNota_nfe_clie_cpf_cnpj').click()
    cy.get('#NfeNota_nfe_clie_cpf_cnpj').type('194.253.550-37')
    // cy.get('#NfeNota_nfe_clie_cpf_cnpj').type(Gerar.CPF())
    cy.get('#NfeNota_nfe_esta_cod_cli').type('Santa Catarina')
    cy.get('#NfeNota_nfe_cida_cod_cli').type('Porto Alegre')
    cy.get('#NfeNota_nfe_endr_nome_cli').type('Rua: Teste Automatizado')
    cy.get('#NfeNota_nfe_endr_numero_cli').type('10')
    cy.get('#NfeNota_nfe_endr_bairro_cli').type('Teste Automatizado, Cypress')
    cy.get('#NfeNota_nfe_endr_cep_cli').type('58330-266')
    cy.get('#NfeNota_nfe_esta_cod_cli').select('SC')
    cy.get('#NfeNota_nfe_cida_cod_cli').select('Florianópolis')
    cy.get('#NfeNota_nfe_clie_fone').click().type(Gerar.Telefone)
    // gerarCPF()
    

});

  Given("clico em salvar", () => {
    cy.get('#sendButton').click()
});

Then("a página deverá ser atualizada contendo 'Notas Fiscais'", () => {
  cy.get('.page-title').should('contain', 'Notas Fiscais')
});

  Given("clico em Pré-Visualizar a Danfe", () => {
    cy.get('.col-md-offset-3 > .btn-primary').click()
    cy.wait(1000)
});

Then("a página deverá ser carregada com a nota fiscal preenchida em rascunho", () => {
  //cy.get('.label').should('contain', 'Rascunho')
});


Given("clico em salvar em rascunho", () => {
  cy.get('.btn-warning').click()
});