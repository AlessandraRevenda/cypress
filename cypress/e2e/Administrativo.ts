import { Given, When, Then, Before } from "@badeball/cypress-cucumber-preprocessor";
import { Home } from "./elements";
import { Veiculos } from "./elements";
import { Clientes } from "./elements";
import { CadastroDeProdutos } from "./elements";

Given("que eu acessei a página home", () => {
  // Executa antes de todos os testes
    cy.login();
    cy.visit('/'); // ou a URL interna que quiser testar
});


Then("os componentes da página devem ser exibidos corretamente", () => {
    Home.assistaVideo().should('contain', 'Assista ao vídeo')
  });



  Given("que eu cliquei no menu",  () => {
    Home.botaoMenu().click()
  });


  Then("deverei visualizar uma aba lateral a esquerda contendo Administrativo", () => {
    Home.menuLateral().should('contain', 'Administrativo')
  });


  Given("cliquei em Administrativo",  () => {
    cy.get('#menuHeader10').click()
  });
  

  Given("deverei visualizar todas as funcionalidades do Administrativo",  () => {
    Home.menuLateral().should('contain', 'Administrativo')
  });
  


  Given("cliquei em Acessórios",  () => {
    cy.get(':nth-child(2) > #espande > :nth-child(1) > a').click()
    // cy.wait('3000')
  });
  


  Given("a página é carregada",  () => {
    cy.get('.filter-title').should('contain','Acessórios')
    // cy.get('.table-title-header').should('contain', 'Acessórios')
  });
  

  Given("deverei visualizar a listagem de acessórios",  () => {
    cy.get('.table-subtitle-header').should('contain', 'Total de registros')
  });


  Given("cliquei em Agenda De Treinamentos",  () => {
    cy.get(':nth-child(2) > #espande > :nth-child(2) > a').click()
  });



  Given("deverei visualizar a listagem da Agenda De Treinamentos",  () => {
    cy.get('.table-title-header').should('contain', 'Agenda de treinamentos')
  });



  Given("cliquei em Bancos",  () => {
    cy.get(':nth-child(2) > #espande > :nth-child(3) > a').click()
  });



  Given("deverei visualizar a listagem dos bancos",  () => {
    cy.get('.table-title-header').should('contain', '')
  });



  Given("cliquei em Cadastro de Revenda Web",  () => {
    cy.get(':nth-child(2) > #espande > :nth-child(4) > a').click()
  });

  Given("a página é carregada com os cadastros",  () => {
    cy.get('.section-heading').should('contain','Solicitação de cadastro')
    
  });

  Given("deverei visualizar a listagem de Cadastro de Revenda Web",  () => {
    cy.get('.section-heading').should('contain', 'Solicitação de cadastro')
  });


  Given("cliquei em Cidades",  () => {
    cy.get(':nth-child(2) > #espande > :nth-child(5) > a').click()
  });
  

  Then("deverei visualizar a listagem de Cidades", () => {
    cy.get('.filter-title').should('contain', 'Filtros')
  });



  When("cliquei em Combustíveis",  () => {
    cy.get(':nth-child(2) > #espande > :nth-child(6) > a').click()
  });


  Then("deverei visualizar a listagem de Combustíveis", () => {
    cy.get('.filter-title').should('contain', 'Filtros')
    // cy.get('.table-title-header').should('contain', 'Combustíveis')
  });


  Given("cliquei em Cores",  () => {
    cy.get(':nth-child(2) > #espande > :nth-child(7) > a').click()
  });
  

  Then("deverei visualizar a listagem de Cores", () => {
    cy.get('.filter-text').should('contain', 'busca')
  });
 

  When("cliquei em Dominios",  () => {
    cy.get(':nth-child(2) > #espande > :nth-child(8) > a').click()
  });
  
  
  Then("deverei visualizar a listagem de Dominios", () => {
    cy.get('.filter-text').should('contain', 'facilitar')
  });


  Given("cliquei em Financeiras",  () => {
    cy.get(':nth-child(2) > #espande > :nth-child(9) > a').click()
  });
  
  
  Then("deverei visualizar a listagem Financeiras", () => {
    cy.get('.filter-text').should('contain', 'para')
  });
  
  

  Given("cliquei em funções do sistema",  () => {
    cy.get(':nth-child(2) > #espande > :nth-child(10) > a').click()
  });
  

  Then("deverei visualizar as funções do sistema", () => {
    cy.get('.page-title').should('contain', 'Funções do sistema')
  });



  When("cliquei em Grupo de Usuários",  () => {
    cy.get(':nth-child(2) > #espande > :nth-child(11) > a').click()
  });
  

  Then("deverei visualizar o Grupo de Usuários", () => {
    cy.get('.page-breadcrumb').should('contain', 'Home')
  });
  

  When("cliquei em Banco de Imagens",  () => {
    cy.get(':nth-child(2) > #espande > :nth-child(12) > a').click()
  });
  

  Then("deverei visualizar o Banco de Imagens", () => {
    cy.get('.filter-title').should('contain', 'Filtros')
});



When("cliquei em Banners do site",  () => {
  cy.get(':nth-child(2) > #espande > :nth-child(13) > a').click()
});


Then("deverei visualizar os Banners do site", () => {
  cy.get('.filter-text').should('contain', 'Utilize')
});


Given("cliquei em Categoria Banners do site",  () => {
  cy.get(':nth-child(2) > #espande > :nth-child(14) > a').click()
  cy.wait(3000)

});

  

Then("deverei visualizar a Categoria Banners do site", () => {
  cy.get('#drawer-search > .q-drawer-container > .fullscreen').click()
});



Given("cliquei em Imagens Do Login",  () => {
  cy.get(':nth-child(2) > #espande > :nth-child(15) > a').click()
});


Then("deverei visualizar Imagens Do Login", () => {
  cy.get('#drawer-search > .q-drawer-container > .fullscreen').click()
});


Given("cliquei em Selos para Veículos",  () => {
  cy.get(':nth-child(2) > #espande > :nth-child(16) > a').click()
});


Then("deverei visualizar Selos para Veículos", () => {
  cy.get('#drawer-search > .q-drawer-container > .fullscreen').click()
});



Given("cliquei em Impressos",  () => {
  cy.get(':nth-child(2) > #espande > :nth-child(17) > a').click()
});



When("deverei visualizar os Impressos",  () => {
  cy.get('.page-title').should('contain', 'Impressos')
});


Given("cliquei em Integradores",  () => {
  cy.get(':nth-child(2) > #espande > :nth-child(18) > a').click()
});



When("deverei visualizar os Integradores",  () => {
  cy.get('.page-title').should('contain', 'Integradores')
});


Given("cliquei em Marcas",  () => {
  cy.get(':nth-child(2) > #espande > :nth-child(19) > a').click()
});


When("deverei visualizar os Marcas",  () => {
  cy.get('.page-title').should('contain', 'Marcas')
});


Given("cliquei em Modelos",  () => {
  cy.get(':nth-child(2) > #espande > :nth-child(20) > a').click()
});


When("deverei visualizar os Modelos",  () => {
  cy.get('#drawer-search > .q-drawer-container > .fullscreen').click()
  cy.get('.table-title-header').should('contain', 'Modelos')
});



Given("cliquei em Modelos dos Integradores",  () => {
  cy.get(':nth-child(2) > #espande > :nth-child(21) > a').click()
});



When("deverei visualizar os Modelos dos Integradores",  () => {
  cy.get('.page-title').should('exist')
});



Given("cliquei em Modulos do Sistema",  () => {
  cy.get(':nth-child(2) > #espande > :nth-child(22) > a').click()
});



When("deverei visualizar os Modulos do Sistema",  () => {
  cy.get('#drawer-search > .q-drawer-container > .fullscreen').click()
  cy.get('.table-title-header').should('exist')
});



Given("cliquei em NF Carga Cfop",  () => {
  cy.get(':nth-child(23) > a').click()
});



 When("deverei visualizar (NF) Carga Cfop",  () => {
  cy.get('#drawer-search > .q-drawer-container > .fullscreen').click()
  cy.get('.table-title-header').should('exist')
});


Given("cliquei em NF Carga Cnae",  () => {
  cy.get(':nth-child(24) > a').click()
});



When("deverei visualizar (NF) Carga Cnae",  () => {
  cy.get('#drawer-search > .q-drawer-container > .fullscreen').click()
  cy.get('.table-title-header').should('exist')
});


Given("cliquei em NF Carga Ncm",  () => {
  cy.get(':nth-child(25) > a').click()
});



When("deverei visualizar NF Carga Ncm",  () => {
  cy.get('#drawer-search > .q-drawer-container > .fullscreen').click()
  cy.get('.table-title-header').should('exist')
});


Given("cliquei em NF Classificação Fiscal",  () => {
  cy.get(':nth-child(26) > a').click()
});



When("deverei visualizar NF Classificação Fiscal",  () => {
  cy.get('#drawer-search > .q-drawer-container > .fullscreen').click()
  cy.get('.table-title-header').should('exist')
});


Given("cliquei em NF Config Fiscal Padrão",  () => {
  cy.get(':nth-child(27) > a').click()
});


When("deverei visualizar NF Config Fiscal Padrão",  () => {
  cy.get('#drawer-search > .q-drawer-container > .fullscreen').click()
  cy.get('.table-title-header').should('exist')
});


Given("cliquei em NF Icms InterEstadual",  () => {
  cy.get(':nth-child(28) > a').click()
});


When("deverei visualizar NF Icms InterEstadual",  () => {
  cy.get('#drawer-search > .q-drawer-container > .fullscreen').click()
  cy.get('.table-title-header').should('exist')
});

Given("cliquei em Notificaçoes",  () => {
  cy.get(':nth-child(29) > a').click()
});


When("deverei visualizar a listagem de Notificaçoes",  () => {
  cy.get('.page-title').should('exist')
});



Given("cliquei em Onboarding",  () => {
  cy.get(':nth-child(30) > a').click()
});


When("deverei visualizar a listagem de Onboarding",  () => {
  cy.get('.page-title').should('exist')
});