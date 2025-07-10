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

Then("eu deverei visualizar toda a listagem de veículos", () => {
  Veiculos.listagemVeic().should('contain', 'Exibindo')
});

Given("os componentes da página devem ser exibidos corretamente", () => {
  //Veiculos.componentesPagVeic().should('contain', 'Dashboard')
  Home.assistaVideo().should('contain', 'Assista ao vídeo')
});

When("eu clico no botão busca avançada", () => {
  Veiculos.buscaAvancada().click()
});

When("deve abrir um modal contendo campos para inserção de detalhes", () => {
  Veiculos.formularioEntradaVeic().should('be.visible')
  // conferir itens
});

When("que eu cliquei no campo data de entrada", () => {
  Veiculos.formularioEntradaVeic().click()
  Veiculos.calendarioSelecionarDataEntrDia().should('be.visible')
  cy.wait(1000)
});

Given("eu seleciono uma data de entrada", () => { 
  Veiculos.calendarioDiaEscolhido().click()
  Veiculos.calendarioDataentrada().should('be.visible')
  cy.wait(1000)
  Veiculos.calendarioDataentrada().contains('1').click()
});

When("deverei visualizar uma listagem contendo todos os veículos correspondentes a data selecionada", () => {
  Veiculos.listagemVeic().should('be.visible')
});

Then("que eu cliquei no campo data de saída", () => {
  Veiculos.calendarioDataSaida().click()
  Veiculos.dataSaida().click()
  cy.wait(1000)
});

Given("eu seleciono uma data de saída", () => {
  Veiculos.seleionarDiaSaida().should('be.visible')
  cy.wait(1000)
  Veiculos.seleionarDiaSaida().contains('28').click()
});

Given("que eu cliquei no campo espécie",  () => {
  Veiculos.especieVeiculo().select('1')
});

Given("deverei selecionar a opção AUTOMÓVEL",  () => {
  Veiculos.especieVeiculo().select('1')
});

Given("que eu cliquei no campo final da placa",  () =>  {
 Veiculos.finalPlaca().click()
});

Given("eu digitar os dados corretos {string}", (texto: string) => {
  Veiculos.finalPlaca().type(texto)
});

Given("deverei visualizar o veículo contendo a placa correspondente",  () =>  {
  Veiculos.placaCorrespondente().should('be.visible')
});

Given("deverei selecionar a opção Todos",  () => {
  Veiculos.opcaoTodos().select('0')
});

Given("que eu cliquei no campo com arquivos",  () => {
  //cy.get('#Veiculos_has_file').click()
  Veiculos.campoComArquivos().select('1')
});

Given("deverei selecionar a opção SIM",  () => {
  Veiculos.campoComArquivos().select('1')
});

Given("que eu digitar no campo Cliente-Fornecedor {string}", (texto: string) =>{
  Veiculos.clienteForenecedor().invoke('val', texto)
});

Given("clico em aplicar filtro",  () => {
  Veiculos.aplicarFiltro().click()
});

Then("deverei visualizar o veículo cadastrado por esse cliente", () => {
  Veiculos.cadastroCliente().should('contain', 'Exibindo')
});

Given("que eu digitei no campo marcador {string}", (texto: string) =>{
  Veiculos.campoMarcador().invoke('val', texto)
});

Then("deverei visualizar o veículo referente ao marcador selecionado", () => {
  Veiculos.VeiculoSelecionado().should('contain', 'Exibindo')
});

Given("clicar Situação - Pre-venda",  () => {
  Veiculos.situacaoPreVenda().click()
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

Given("clico no botão Novo",  () => {
  Veiculos.botaoNovoVeic().click()
});

Then("eu deverei visualizar uma ficha para inclusão de um novo veículo", () => {
  Veiculos.fichaInclusaoNovoVeic().should('contain', 'Incluir')
});

Then("deverei preencher todas as informações corretamente", () => {
 Veiculos.lojaFilial().select('Ar Motors')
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
 Veiculos.anoFabricacao().select('2023')
 cy.wait(1000)
 Veiculos.kilometragem().type('40km')
 Veiculos.campoAdiconal().type('Veículo aleatório cadastrado com Cypress durante teste automatizado.')
 Veiculos.corVeiculo().select('BRANCO')
 OpcaoAleatoria(Cambio)
 OpcaoAleatoria(QuantidadePortas)
 cy.get('.blue').contains('Salvar + Entrada de Estoque').click()
 // cy.get('#Veiculos_veic_anofabr').select()
// cy.get('#Veiculos_veic_anomodelo').select()
// cy.get('#Veiculos_camb_cod').select()
// cy.get(':nth-child(13) > .col-md-6 > .form-group > .col-md-8 > .select2 > .selection > .select2-selection').select()
// cy.get('#Veiculos_cidade_emplacamento').type()
// cy.get('#Veiculos_comb_cod').select()
// cy.get('#Veiculos_core_cod').select()
// cy.get('#Veiculos_veic_km').type()
// cy.get('#Veiculos_veic_qtdportas').select()
// cy.get('[onclick="veiculos.sendAllVeiculosForms('','create_new','null','null',1)"]').click()
});