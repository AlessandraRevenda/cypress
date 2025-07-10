import { Given, When, Then, Before } from "@badeball/cypress-cucumber-preprocessor";
import { Home } from "./elements";

Given("que eu acessei a página home", () => {
    // Executa antes de todos os testes
    cy.visit('/')
});

Then("os componentes da página foram exibidos corretamente", () => {
    Home.assistaVideo().should('contain', 'Assista ao vídeo')
});

Given("eu clico no icone menu",  () => {
    Home.botaoMenu().click()
});

Given("deverei visualizar o icone estoque",  () => {
    cy.get('#menuHeader40').should('exist')
});

Given("que eu clico no icone estoque",  () => {
    cy.get('#menuHeader40').click()
});

Then("deverei visualizar todas as funcionalidades do estoque", () => {
    Home.menuLateral().should('contain', 'Home')
});
Given("clico em saída de estoque",  () => {
    cy.contains('Saída De Estoque').click()
});

Then("visualizei uma ficha de inclusão de saída", () => {
    cy.get('.page-title').should('contain', 'Incluir saída')
});
Given("eu preencher as informações de saída corretamente",  () => {
    cy.get('.hidden-sm').click()
    cy.get('#menuHeader40').click()
    cy.get('#Vendas_marca_modelo').type('Co')
     cy.get('.ac_over').click()
    cy.get('.form-group:nth-child(6) .radio-list').click()
    cy.get('#Vendas_id_type > .radio-inline:nth-child(4)').click()
    cy.get('#Vendas_clie_nome').click().type('junior')
    cy.get('.ac_over').click()
    cy.wait(2000)
    cy.get('#Vendas_id_vendedor').select('1 teste')
    cy.get('#Vendas_valor_venda').type('150.000,00')
    cy.get('#Vendas_paymentMethods').select('Dinheiro')
    cy.get('.saida > .col-md-9 > .input-group .fa').click()
    cy.get('#SalePayment_total_amount').click().type('150.000,00')
    cy.get('#salePaymentAjaxButtonForm').click()
    cy.get('#Payment_payment_type_id').select('Dinheiro',{force:true})
    cy.get('#despacho_payments > .form-group > :nth-child(2) > .input-group > .input-group-btn > .btn').click()
    cy.get('#Payment_total_amount').click().type('150.000,00')
    cy.get('#payment-form > .form-actions > .col-md-offset-3 > .blue').click()
    cy.get('#Vendas_observacao_transferencia').click({force:true}).type('teste qa')
    cy.get('#Vendas_id_canal_venda').select('MERCADOLIVRE',{force:true})
    cy.get('#Vendas_obs_canal_venda').click({force:true}).type('teste')
    cy.get('#Vendas_observacao_recibo').click({force:true}).type('teste')
    cy.get('#Vendas_observacoes').click({force:true}).type('teste')
});

Then("clicar em salvar", () => {
    cy.get('#save-button').click({force:true})
});

Then("deverei visualizar um campo de inclusão de nome do veículo", ()=>{
    cy.get("#Vendas_marca_modelo").type('Jeep')    
})