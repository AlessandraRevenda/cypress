import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import Gerar from "./GeradorDados";
import { CadastroDeProdutos } from "./elements";

Cypress.on('uncaught:exception', (err, runnable) => {
  return false
});

Given("que eu acessei a página home", () => {
  // Executa antes de todos os testes
  cy.login();
  cy.visit('/')
});

Given("os componentes da página devem ser exibidos corretamente", () => {
  Wait(6)
  CadastroDeProdutos.componentesPagina().should('contain', 'Dashboard')
});

When("eu clico no ícone veículos", () => {
  CadastroDeProdutos.iconeVeiculos().click()
  Wait(6)
});

Then("deverei visualizar toda a listagem de veículos", () => {
  CadastroDeProdutos.listagemDeVeiculos().should('contain', 'Exibindo')
});

Given("que eu clico no botão novo", () => {
  CadastroDeProdutos.incluirNovo().click()
});

Then("deverei visualizar um formulário de cadastro de produtos", () => {
  CadastroDeProdutos.formCadstDeProdutos().should('contain', 'Incluir')
});

Then("visualizei o formulário de cadastro de produtos", () => {
  CadastroDeProdutos.formCadstDeProdutos().should('contain', 'Incluir')
});

Given("clicar em Salvar + Entrada do Estoque", () => {
  CadastroDeProdutos.botaoSalvarEntEstoque().contains('Salvar + Entrada de Estoque').click()
});

Then("deverei ver a página atualizada contendo Incluir entrada", () => {
  CadastroDeProdutos.PaginaIncluirEntrada().should('contain', 'Incluir entrada')
});

Then("deverei ver a página atualizada contendo Dados", () => {
  cy.get('#tab-1 > :nth-child(2)').should('contain', 'Dados')
});
function numeroAleatorio(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function selecionarOpcaoAleatoria(selector: string, isSelect: boolean = true): void {
  cy.get(selector)
    .should('exist')
    .and(($listing) => {
      expect($listing.length).to.be.greaterThan(0);
    })
    .then((listing) => {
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
    });
}

function OpcaoAleatoria(id: string, isSelect = true): void {
  const by = isSelect ? `${id} > option` : `${id} > li`;
  selecionarOpcaoAleatoria(by, isSelect);
}

const Empresa = '#Veiculos_id_filial';
function GerarPlacaAleatoria(): void {
  CadastroDeProdutos.placaVeiculo().type(Gerar.Placa());
}

const TipoVeiculo = '#Veiculos_tpve_cod'
function Selecionar(id: string, item: string): void {
  cy.get(id).should('be.visible').select(item)
}

function Wait(seconds: number): void {
  cy.wait(seconds * 1000)
}
const MarcaVeiculo = '#select2-Veiculos_marc_cod-container';
const ListaMarcaVeiculo = '#select2-Veiculos_marc_cod-results';
const ModeloBase = '#select2-Veiculos_model_base-container';
const ListaModeloBase = '#select2-Veiculos_model_base-results';
const Modelo = '#select2-Veiculos_mode_cod-container';
const ListaModelo = '#select2-Veiculos_mode_cod-results';
const AnoFabricacao = '#Veiculos_veic_anofabr';
const Cambio = '#Veiculos_camb_cod';
const QuantidadePortas = '#Veiculos_veic_qtdportas';
const Quilometragem = '#Veiculos_veic_km';
const Combustivel = '#Veiculos_comb_cod';
const CampoAdicional = '#Veiculos_veic_adicional';
const Cor = '#Veiculos_core_cod';
const AnoModelo = '#Veiculos_veic_anomodelo';

Given("eu preencher as informações corretamente de {string}", (item: string) => {
  OpcaoAleatoria(Empresa)
  GerarPlacaAleatoria()
  // Wait(6)
  Selecionar(TipoVeiculo, item)
  Wait(6)
  cy.get(MarcaVeiculo).click()
  OpcaoAleatoria(ListaMarcaVeiculo, false)
  Wait(6)
  if (item == 'AUTOMÓVEL') {
    cy.get(ModeloBase).click()
    OpcaoAleatoria(ListaModeloBase, false)
    Wait(3)
  }
  cy.get(Modelo).click()
  OpcaoAleatoria(ListaModelo, false)
  cy.get(Quilometragem).type(numeroAleatorio(100, 90000).toString())
  cy.get(AnoFabricacao).select(numeroAleatorio(2020, 2024).toString(), { force: true })
  cy.get(AnoModelo).select(numeroAleatorio(2020, 2024).toString())
  OpcaoAleatoria(Cambio)
  OpcaoAleatoria(Combustivel)
  OpcaoAleatoria(Cor)
  OpcaoAleatoria(QuantidadePortas)
  cy.get('#Veiculos_veic_renavan').type('4444')
  cy.get(CampoAdicional).type(item + ' Cadastrado (a) aleatóriamente com teste automatizado por Cypress')
});