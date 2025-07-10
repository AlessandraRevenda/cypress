import { Given, When, Then, Before } from "@badeball/cypress-cucumber-preprocessor";
import { Home } from "./elements";

Given("que eu acessei a página home", () => {
    // Executa antes de todos os testes
     cy.login();
    cy.visit('/')
});

Then("os componentes da página foram exibidos corretamente", () => {
    Home.assistaVideo().should('contain', 'Assista ao vídeo')
});

When("eu clico no icone menu",  () => {
    cy.get('.hidden-sm').click({force:true})
});


Given("digito no campo pesquisável estoque",  () => {
    cy.get('#filtro-nome').type('Estoque')
});

Given("deverei visualizar o icone estoque",  () => {
    cy.get('#menuHeader40').should('exist')
});


Given("que eu clico no icone estoque",  () => {
    cy.get('#menuHeader40').click({force:true})
});


Then("deverei visualizar todas as funcionalidades do estoque", () => {
    Home.menuLateral().should('contain', 'Home')
});


When("clico em fornecedores",  () => {
    cy.get(':nth-child(7) > #espande > :nth-child(1) > a').click({force:true})
    
});

Then("deverei visualizar a listagem com todos os fornecedores", () => {
    cy.get('#veiculos-grid')
    });


Then("clico em Análise de Rentabilidade", () => {
    cy.get(':nth-child(7) > #espande > :nth-child(2) > a').click()
    });
    
    

Then("deverei visualizar a Análise de Rentabilidade", () => {
    cy.get('.page-title').should('be.visible')
});
    

When("clico em Controle Despachante",  () => {
    cy.get(':nth-child(7) > #espande > :nth-child(3) > a').click()    
});
        

Then("deverei visualizar o Controle Despachante", () => {
    cy.get('.page-title').contains('Controle de despachante')
});




Given("clico em Entrada De Estoque",  () => {
    cy.get(':nth-child(7) > #espande > :nth-child(4) > a').click()
});


Then("deverei visualizar a ficha de Entrada de Estoque", () => {
    cy.get('.page-title').should('contain','Incluir entrada')
});


Given("clico em Lançamentos",  () => {
    cy.get(':nth-child(7) > #espande > :nth-child(5) > a').click()
});


Then("deverei visualizar a listagem de Lançamentos", () => {
    cy.get('.page-title').should('contain','Lançamentos')
});



Given("clico em Liberar Pré-Venda",  () => {
    cy.get(':nth-child(7) > #espande > :nth-child(6) > a').click()
});



Then("deverei visualizar a listagem de liberação de Pré-Venda", () => {
    cy.get('.page-title').should('contain','Veículos')
});



Given("clico em Localização De Veículos",  () => {
    cy.get(':nth-child(7) > #espande > :nth-child(7) > a').click()
});



Then("deverei visualizar a listagem de Localização De Veículos", () => {
    cy.get('.page-title').should('contain','Localização de veículos')
});


Given("clico em Orçado vs Realizado",  () => {
    cy.get(':nth-child(7) > #espande > :nth-child(8) > a').click()
});



Then("deverei visualizar a listagem de Orçado vs Realizado", () => {
    cy.get('.page-title').should('contain','Orçado vs Realizado')
});



Given("clico em Painel",  () => {
    cy.get(':nth-child(7) > #espande > :nth-child(9) > a').click()
});


Then("deverei visualizar o Painel de informações", () => {
    cy.get('.page-title').should('contain','Painel')
});


Given("clico em Pendências",  () => {
    cy.get(':nth-child(7) > #espande > :nth-child(10) > a').click()
});



Then("deverei visualizar a listagem de Pendências", () => {
    cy.get('.page-title').should('contain','Pendências')
});


Given("clico em Pesquisar",  () => {
    cy.get(':nth-child(7) > #espande > :nth-child(11) > a').click()
});


Then("a página é atualizada para tela de pesquisa", () => {
    
});



Given("clico em Pré-Venda",  () => {
    cy.get(':nth-child(7) > #espande > :nth-child(12) > a').click()
});


Then("deverei visualizar a listagem de Pré-Venda", () => {
    
});


Given("clico em Saída de Estoque",  () => {
    cy.get(':nth-child(7) > #espande > :nth-child(13) > a').click()
});



Then("deverei visualizar a listagem de Saída de Estoque", () => {
    
});



Given("clico em Sinal De Negócio",  () => {
    cy.get(':nth-child(7) > #espande > :nth-child(14) > a').click()
});


Then("deverei visualizar a listagem de Sinal De Negócio", () => {
    
});



Given("clico em Veículos A Venda",  () => {
    cy.get(':nth-child(7) > #espande > :nth-child(15) > a').click()
});


Then("deverei visualizar a listagem com os Veículos A Venda", () => {
    
});



Given("clico em Veículos Vendidos",  () => {
    cy.get(':nth-child(7) > #espande > :nth-child(16) > a').click()
});



Then("deverei visualizar a listagem com os Veículos Vendidos", () => {
    
});



Given("clico em Vistoria",  () => {
    cy.get(':nth-child(7) > #espande > :nth-child(17) > a').click()
});


Then("deverei visualizar a listagem com os Veículos vistoriados", () => {
});


Given("clico em Estoque Mais",  () => {
    cy.get('#menuHeader41').click()
});



Then("deverei visualizar a listagem do Estoque Mais", () => {
});



Given("clico em Veículos A Venda Novo",  () => {
    cy.get(':nth-child(7) > #espande > :nth-child(15) > a').click()
});



Then("deverei visualizar a listagem com os Veículos A Venda Novo", () => {
});
