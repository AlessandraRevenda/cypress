import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import Gerar from "./GeradorDados";
import { Veiculos } from "./elements";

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
  
  Then("eu deverei visualizar toda a listagem de veículos", () => {
    Veiculos.listagemVeic().should('contain', 'Exibindo')
  });
  
  Given("os componentes da página devem ser exibidos corretamente", () => {
    Veiculos.componentesPagVeic().should('contain', 'Dashboard')
  });

  

  Given("clico no botão Novo",  () => {
    Veiculos.botaoNovoVeic().click()
  });
  
  Then("eu deverei visualizar uma ficha para inclusão de um novo veículo", () => {
    Veiculos.fichaInclusaoNovoVeic().should('contain', 'Incluir')
  });
  
  Then("deverei preencher todas as informações corretamente", () => {
   Veiculos.lojaFilial().select('Loja Car Exclusive')
   Veiculos.placaVeiculo().type(Gerar.Placa())
   Veiculos.marcaVeiculo().click()
   Veiculos.selecionarMarcaVeic().contains('JEEP').click()
   cy.wait(1000)
   Veiculos.modeloBaseVeic().click()
   Veiculos.resultadosModeloBase().contains('COMMANDER').click()
   cy.wait(1000)
   Veiculos.listagemParaSelecionar().click()
   Veiculos.tabelaDalistagem().contains('COMMANDER LIMITED T270 TURBO').click()
   cy.wait(1000)
   cy.get('#Veiculos_veic_renavan').click()
   cy.wait(1000)
   cy.get('#Veiculos_veic_renavan').type('0000')
   Veiculos.anoFabricacao().select('2024')
   cy.wait(1000)
   Veiculos.kilometragem().type('20km')
   Veiculos.campoAdiconal().type('Veículo aleatório cadastrado com Cypress durante teste automatizado.')
   Veiculos.corVeiculo().select('PRETO')
   OpcaoAleatoria(Cambio)
   OpcaoAleatoria(QuantidadePortas)
   cy.get('#Veiculos_veic_chassi').type('090909')
   cy.get('.blue').contains('Salvar + Entrada de Estoque').click()
});


Given("que visualizo a ficha de entrada de estoque",  () => {
    cy.get('.page-title').click()
});


Given("preencho as informações de entrada de estoque corretamente",  () => {
    cy.get('#Veiculos_veic_tipo_0').click()
    cy.get('#Compras_clie_nome').type('Teste auto')
    cy.get('.ac_over').click()
    cy.get('#Compras_clie_nome_doc').type('Teste auto')
    cy.get('.ac_over').click()
    cy.get('#Compras_id_canal').select('LOJA')
    cy.get('#Veiculos_veic_valorcompra').type('150.00000')
    cy.get('#Veiculos_veic_valorfinal').click()
});


Given("eu preencher as informações contendo erros",  () => {
  Veiculos.lojaFilial().select('Loja Car Exclusive')
   Veiculos.placaVeiculo().type(Gerar.Placa())
   Veiculos.marcaVeiculo().click()
   Veiculos.selecionarMarcaVeic().contains('JEEP').click()
   cy.wait(1000)
   Veiculos.modeloBaseVeic().click()
   Veiculos.resultadosModeloBase().contains('COMMANDER').click()
   cy.wait(1000)
   Veiculos.listagemParaSelecionar().click()
   Veiculos.tabelaDalistagem().contains('COMMANDER LIMITED T270 TURBO').click()
   cy.wait(1000)
   cy.get('#Veiculos_veic_renavan').click()
   cy.wait(1000)
   cy.get('#Veiculos_veic_renavan').type('0')
   Veiculos.anoFabricacao().select('2025')
   cy.wait(1000)
   Veiculos.kilometragem().type('15km')
   Veiculos.campoAdiconal().type('Veículo aleatório cadastrado com Cypress durante teste automatizado.')
   Veiculos.corVeiculo().select('')
   OpcaoAleatoria(Cambio)
   OpcaoAleatoria(QuantidadePortas)
   cy.get('#Veiculos_veic_chassi').type('0')
   cy.get('.blue').contains('Salvar + Entrada de Estoque').click({force:true})
  });

  Then("deverei visualizar a mensagem de erro", () => {
});
  

Given("clico em salvar",  () => {
    cy.get('.col-md-offset-3 > .blue').click()
});


Then("a entrada no estoque é realizada com sucesso", () => {
    
});



Given("preencho as informações de entrada de estoque contendo erros",  () => {
  cy.get('#Veiculos_veic_tipo_0').click()
  cy.get('#Compras_clie_nome').type('sem nome teste')
  cy.get('.ac_over').click()
  cy.get('#Compras_clie_nome_doc').type('sem nome teste')
  cy.get('.ac_over').click()
  cy.get('#Compras_id_canal').select('LOJA')
  cy.get('#Veiculos_veic_valorcompra').type('')
  cy.get('#Veiculos_veic_valorfinal').click()
  cy.get('.col-md-offset-3 > .blue').click()
});




