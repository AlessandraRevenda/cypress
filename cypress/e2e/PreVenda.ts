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

Given("que acessei o sistema", () => {
    // Executa antes de todos os testes
    cy.visit('/')
});

Given("que eu clico em menu",  () => {
    Home.botaoMenu().click()
});

Given("digito Pré-Venda no campo de pesquisa",  () => {
    cy.get('#filtro-nome').type('Pré-Venda')
});

Given("clico em Pré-Venda",  () => {
    cy.get(':nth-child(8) > #espande > :nth-child(12) > a').click()
    // cy.get(':nth-child(8) > #espande > :nth-child(6) > a').click()
    // cy.get(':nth-child(8) > #espande > :nth-child(12) > a').click()
    //    cy.get(':nth-child(8) > #espande > :nth-child(12) > a').click()
    // cy.get(':nth-child(8) > #espande > :nth-child(11) > a').click()
});

Then("deverei visualizar a página atualizada", () => {
   
});


Given("eu digito {string} no campo veículo", (texto:string) =>  {
    cy.get('#Vendas_marca_modelo').type(texto)
    cy.get('.ac_over').click()
    // cy.get('.ac_over').click()
});

Given("clico no icone Pré-venda",  () => {
    cy.get('#Vendas_marca_modelo').type('com')
    cy.get('.ac_over').click()
    cy.get('#Vendas_id_type_3').click()

    // cy.get('#Vendas_id_type_3').click()
});

When("digito o nome do cliente {string}",  (texto:string) =>{
    cy.get('#Vendas_clie_nome').click()
    cy.get('#Vendas_clie_nome').type(texto)
});

Given("seleciono o vendedor {string}",  (texto:string) => {
    cy.get('#Vendas_id_vendedor').select(texto)
});

Given("seleciono a forma de pagamento {string}",  (texto:string) => {
    cy.get('#Vendas_paymentMethods').select(texto)
});

Given("seleciono o método de pagamento {string}",  (texto:string) => {
    cy.get('#Payment_payment_type_id').select(texto)
});

Given("digito em observação de transferencia {string}",  (texto:string) => {
    cy.get('#Vendas_observacao_transferencia').type(texto)
});

Given("seleciono o canal de venda", () => {
    OpcaoAleatoria('#Vendas_id_canal_venda')
});

Given("clico no botão mais",  () => {
    cy.get(':nth-child(7) > .col-md-9 > .input-group > .input-group-btn > .btn').click()
    cy.wait(2000)
});

Given("seleciono o banco {string}",  (texto:string) => {
    cy.get('#SalePayment_bank_name').click()
    cy.get('#SalePayment_bank_name').type(texto)    
    cy.get('.ac_over').click()
});

Given("seleciono a quantidade de pareclas", () => {
    cy.get('#SalePayment_recurrence').select('10')
});



Given("digito o valor das parcelas", () => {
    cy.get('#SalePayment_recurrence_amount').type('1500000')
}); 



Given("digito o valor financiado", () => {
    cy.get('#SalePayment_total_amount').type('1500000')
});

Given("clico em salvar",  () => {
    cy.get('#salePaymentAjaxButtonForm').click()   
});

Given("digito o valor de venda",  () => {
    cy.get('#Vendas_valor_venda').type('150.000,00')
    cy.get('#Vendas_paymentMethods').select('Dinheiro',{force:true})
    cy.get('#Payment_payment_type_id').select('Dinheiro',{force:true})
    cy.get(':nth-child(7) > .col-md-9 > .input-group > .input-group-btn > .btn').click({force:true})
    cy.get('#SalePayment_total_amount').type('150.000,00')
    cy.get('#salePaymentAjaxButtonForm').click()
    // cy.get('.btn green').click()  
});

Given("salvo as informações",  () => {
    cy.get('#save-button').click()   
});

Given("clico em transferencia" , () => {
    cy.get('#Vendas_status_transferencia_1').click()
});

Then("deverei visualizar uma mensagem de erro", () => {
    cy.get('.alert.alert-danger').should('contain', 'erro')
});

// Then("deverei visualizar uma mensagem de sucesso", () => {
//     cy.get('.display-none').should('contain', 'sucesso')
// });

