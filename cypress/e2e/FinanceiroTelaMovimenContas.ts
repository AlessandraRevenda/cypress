import { Given, When, Then, Before } from "@badeball/cypress-cucumber-preprocessor";
import { Home } from "./elements";

Given("que eu acessei a página home", () => {
  // Executa antes de todos os testes
  cy.login();
  cy.visit('/')
});

Then("os componentes da página devem ser exibidos corretamente", () => {
  Home.assistaVideo().should('contain', 'Assista ao vídeo')
});


Given("que eu cliquei no menu", () => {
  Home.botaoMenu().click()
});

Given("digito no campo pesquisável Financeiro", () => {
  cy.get('#filtro-nome').type('Financeiro')

});

Given("clico em pesquisar", () => {
  cy.get('#filtro-nome').click()

});


Given("clico em Financeiro", () => {
  cy.get('#menuHeader45').click()

});

Then("deverá aparecer a listagem do Financeiro", () => {
  cy.get('#mnu').should('contain', 'Comissões')
});

Given("eu clico no icone Saldo", () => {
  cy.get(':nth-child(9) > #espande > :nth-child(11) > a').click()
  //cy.get(':nth-child(10) > #espande > :nth-child(11) > a')

});

Then("a página é carregada para a tela de Saldos", () => {
  cy.get('.page-title').should('contain', 'Saldo')
});

Given("eu clico em Saldo da conta", () => {
  cy.get('#yw0 > :nth-child(3) > .btn').click()

});

Then("deverá abrir um modal contendo o saldo das contas", () => {
  cy.get('#saldo_contas').should('contain', 'Saldo')
});


Given("eu clico em ações", () => {
  cy.get('.btn-group.dropdown > .text-white').click()

});

Given("seleciono exportar", () => {
  cy.get('.open > .dropdown-menu > :nth-child(3) > a').click()

});

Then("o documento contendo o saldo das contas é exportado com sucesso", () => {

});


Given("clico em selecionar conta ITAU TESTE", () => {
  cy.get('#MovimentacaoContas_conta_cod').select('ITAU TESTE')

});



Given("clico em selecionar período", () => {
  cy.get('#MovimentacaoContas_period').select('Hoje')

});

Then("a tela é carregada contendo o saldo das contas com sucesso", () => {

});


Given("clico em selecionar período Últimos 7 dias", () => {
  cy.get('#MovimentacaoContas_period').select('Últimos 7 dias')

});


Given("eu clico em comissões", () => {
  cy.get(':nth-child(10) > #espande > :nth-child(1) > a').click()
  // cy.wait('5000')

});


Then("a tela é carregada contendo a listagem das comissões", () => {

});


Given("eu clico em Comparativo de Categorias", () => {
  cy.get(':nth-child(10) > #espande > :nth-child(2) > a').click()

});


Then("a tela é carregada contendo a listagem com o Comparativo de Categorias", () => {

});


Given("eu clico em Conciliação Bancária", () => {
  cy.get(':nth-child(10) > #espande > :nth-child(3) > a').click()

});


Then("a tela é carregada contendo a listagem com a Conciliação Bancária", () => {

});


Given("eu clico em Conrole de Quitação", () => {
  cy.get(':nth-child(10) > #espande > :nth-child(4) > a').click()

});


Then("a tela é carregada contendo a listagem com o Conrole de Quitação", () => {

});


Given("eu clico em Financiamentos", () => {
  cy.get(':nth-child(10) > #espande > :nth-child(5) > a').click()

});


Then("a tela é carregada contendo a listagem dos Financiamentos", () => {

});


Given("eu clico em Painel", () => {
  cy.get(':nth-child(10) > #espande > :nth-child(7) > a').click()

});


Then("a tela é carregada contendo o Painel Gráfico", () => {

});


Given("eu clico em Relatório Financeiro", () => {
  cy.get(':nth-child(10) > #espande > :nth-child(10) > a').click()

});


Then("a tela é carregada contendo a listagem com os Relatórios Financeiros", () => {

});



Given("digito no campo pesquisável Movimentação de Contas", () => {
  cy.get('#filtro-nome').type('Movi')

});


Given("clico em Movimentação de Contas", () => {
  cy.get(':nth-child(10) > #espande > :nth-child(6) > a').click()
  cy.get('.page-breadcrumb > :nth-child(4) > a').click()

});


Then("deverá aparecer a listagem de Movimentação de Contas", () => {

});


Given("eu clico em ações na listagem", () => {
  cy.get('#MovimentacaoContas_extended_search').type('Antonio De Padua Andrade Junior')
  cy.get('a[class="btn blue"]').click()
  cy.wait(2000)
  cy.get(':nth-child(1) > [wrap="no-wrap"] > .btn-group > .btn').click()
});


Given("clico em Alterar", () => {
  cy.get(':nth-child(1) > [wrap="no-wrap"] > .btn-group > .dropdown-menu > :nth-child(1) > a').click()


});


Given("clico em busca avançada", () => {
  cy.get('#extended-search-form > .btn-link').click()


});



Given("eu seleciono baixados sim", () => {
  cy.get('#MovimentacaoContas_baixado').select('Sim')

});



Then("deverá aparecer a listagem de Movimentação de Contas com os títulos baixados", () => {

});


Given("abre um modal para incluir a alteração das parcelas", () => {
  cy.get('#basicUpdate > .modal-dialog > .modal-content > .modal-up-view > .modal-header').should('contain', 'Movimentação')


});



Given("eu altero as parcelas", () => {
  cy.get('#MovimentacaoContas_valor_titulo').type('400')

});


Given("salvo", () => {
  cy.get('.col-md-12 > .blue').click()

});


Then("a alteração é realizada com sucesso", () => {

});



Given("clico em Parcelar", () => {
  cy.get(':nth-child(1) > [wrap="no-wrap"] > .btn-group > .dropdown-menu > :nth-child(9) > a').click()

});



Given("abre um modal para parcelamento", () => {
  cy.get('#parcelar-movimentacao-conta > .modal-dialog > .modal-content > .modal-header > #modal-title').should('contain', 'Parcelamento de títulos')

});



Given("eu incluo as parcelas", () => {
  cy.get('#MovimentacaoContas_qtde_repeticoes').type('36')
  cy.get('#proximo-passo-parcelar').click()
});



Given("clico em salvar", () => {
  cy.get('#parcelar-submit').click()
});



Then("o parcelamneto é realizada com sucesso", () => {

});



// cy.get(':nth-child(1) > [wrap="no-wrap"] > .btn-group > .dropdown-menu > :nth-child(1) > a')