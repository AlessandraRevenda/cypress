import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import Gerar from "./GeradorDados";
import { Veiculos } from "./elements";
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

const Cambio = '#Veiculos_camb_cod';
const QuantidadePortas = '#Veiculos_veic_qtdportas';

Given("que eu acessei a página home", () => {
  // Executa antes de todos os testes
  cy.login();
  cy.visit('/')
});

Given("eu clico no ícone veículos", () => {
    Veiculos.iconeVeiculos().click()
  });
  
Given("a página de veículos é carregada", () => {
    Veiculos.tituloPaginaVeic().should('contain', 'Veículos')
  });

Then("os componentes da página devem ser exibidos corretamente", () => {
    Home.assistaVideo().should('contain', 'Assista ao vídeo')
  });

Given("que eu clico no ícone veículos", () => {
    Veiculos.iconeVeiculos().click()
  });

Then("os componentes da página foram exibidos corretamente", () => {
    cy.get('.page-title').should('contain', 'Veículos')
  });

// When("eu clico no botão busca avançada", () => {
//     Veiculos.buscaAvancada().click()
//   });

Given("clicar Situação - Pre-venda",  () => {
    cy.get(':nth-child(5) > .btn').click()
    // Veiculos.situacaoPreVenda().click()
  });

Given("em {string}",  (texto:string) => {
    cy.contains(texto).click({force: true})
  });

Then("deverá exibir a listagem contendo todos os veículos", () => {
    Veiculos.listagemVeic().should('contain', 'Exibindo')
  });
  
Then("deverá exibir a listagem contendo os veículos cadastrados", () => {
    Veiculos.listagemVeic().should('contain', 'Exibindo')
  });

Then("deverá exibir a listagem contendo  os veículos em estoque", () => {
    Veiculos.listagemVeic().should('contain', 'Exibindo')
  });
  
Then("deverá exibir a listagem contendo  os veículos vendidos", () => {
    Veiculos.listagemVeic().should('contain', 'Exibindo')
  });
  
Then("deverá exibir a listagem contendo  os veículos devolvidos", () => {
    Veiculos.listagemVeic().should('contain', 'Exibindo')
  });
  
Then("deverá exibir a listagem contendo  os veículos excluidos", () => {
    Veiculos.listagemVeic().should('contain', 'Exibindo')
  });
  
Then("deverá exibir a listagem contendo  os veículos Pre-venda", () => {
    Veiculos.listagemVeic().should('contain', 'Exibindo')
  });
  
Then("deverá exibir a listagem contendo  os veículos transferidos", () => {
    Veiculos.listagemVeic().should('contain', 'Exibindo')
  });

Given("que eu clico no icone financeiro",  () => {
    cy.get('#menuOptions > :nth-child(3) > a').click()
});

Then("visualizei a listagem contendo Movimentação Contas", () => {
    cy.get('.page-title').should('contain', 'Movimentação Contas')
});

Then("que eu clico no icone situação", () => {
  cy.get('#extended-search-form > :nth-child(5) > .btn').click()
  // cy.get('.open > .dropdown-menu > :nth-child(4) > a').select('Receber vencidos')
});

// Then("seleciono todos", () => {
//     cy.get('.btn-group-xs > .btn:nth-child(1)').click()
// });

Then("deverei visualizar todos os títulos da Movimentação Contas", () => {
    cy.get('.summary').should('contain', 'Exibindo')
});

Then("seleciono Receber vencidos", () => {
  // cy.get('[data-top="531.7777709960938"]').select('Receber vencidos')
  cy.get('.open > .dropdown-menu > :nth-child(4) > a').click()
  // cy.get('.tabbable-custom > .nav > :nth-child(2) > a').click()
});

Then("deverei visualizar os títulos a Receber vencidos da Movimentação Contas", () => {
    cy.get('.summary').should('contain', 'Exibindo')
});

Then("seleciono Receber a vencer", () => {
  cy.get('.open > .dropdown-menu > :nth-child(5) > a').click({force:true})
//   cy.get('.tabbable-custom > .nav > :nth-child(5) > a').click()
});

Then("deverei visualizar os títulos Receber a vencer da Movimentação Contas", () => {
    cy.get('.summary').should('contain', 'Exibindo')
});

Then("seleciono Receber abertos", () => {
  cy.get('.open > .dropdown-menu > :nth-child(7) > a').click()
  // cy.get('.tabbable-custom > .nav > :nth-child(2) > a').click()
});

Then("deverei visualizar os títulos Receber abertos da Movimentação Contas", () => {
    cy.get('.summary').should('contain', 'Exibindo')
});

Then("seleciono Pagar vencidos", () => {
  cy.get('.open > .dropdown-menu > :nth-child(2) > a').click()
  // cy.get('.tabbable-custom > .nav > :nth-child(4) > a').click()
});

Then("deverei visualizar os títulos a Pagar vencidos da Movimentação Contas", () => {
    cy.get('.summary').should('contain', 'Exibindo')
});

Then("seleciono Pagar a vencer", () => {
  cy.get('.open > .dropdown-menu > :nth-child(3) > a').click()
  // cy.get('.tabbable-custom > .nav > :nth-child(4) > a').click()
});

Then("deverei visualizar os títulos Pagar a vencer da Movimentação Contas", () => {
    cy.get('.summary').should('contain', 'Exibindo')
});

Then("seleciono Pagar aberto", () => {
  cy.get('.open > .dropdown-menu > :nth-child(6) > a').click()
  // cy.get('.tabbable-custom > .nav > :nth-child(4) > a').click()
});


Then("deverei visualizar os títulos Pagar aberto da Movimentação Contas", () => {
    cy.get('.summary').should('contain', 'Exibindo')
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

Given("eu clico em Financeiro",  () => {
    cy.get('#menuHeader45').click()
  });


Given("depois em Comissões",  () => {
  cy.wait(3000)
  cy.get(':nth-child(10) > #espande > :nth-child(1) > a').click()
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
  