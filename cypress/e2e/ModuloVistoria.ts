import { Given, When, Then, Before } from "@badeball/cypress-cucumber-preprocessor";
import { Home } from "./elements";

Given("que eu acessei a página home", () => {
  // Executa antes de todos os testes
    cy.login();
    cy.visit('/'); // ou a URL interna que quiser testar
});

Then("os componentes da página devem ser exibidos corretamente", () => {
  Home.assistaVideo().should('contain', 'Assista ao vídeo')
});

Given("eu clico no ícone do menu",  () => {
    Home.botaoMenu().click()
  });

  Given("digito no campo pesquisável estoque e clico em vistoria",  () => {
    cy.wait(1000)
    cy.get('#filtro-nome').type('Estoque')
    //cy.get(':nth-child(6) > #espande > :nth-child(17) > a').click()
    cy.get(':nth-child(7) > #espande > :nth-child(17) > a').click()
  });

  Given("clico em Vistoria",  () => {
    cy.get(':nth-child(6) > #espande > :nth-child(17) > a').click()
  });

  Given("clico em Tipos De Vistoria",  () => {
    cy.contains('Tipo da vistoria').click()
  });
  
   Given("a página deverá ser redirecionada para a Módulo Vistoria Checklist",  () => {
    cy.get('.panel-title > .collapsed')
  });
  
  Then("a página deverá ser redirecionada para o Módulo Vistoria Checklist", () => {
  cy.url().should('include', '/vistoria/ve');
});
  
  Given("a página deverá ser redirecionada para a Módulo Vistoria",  () => {
    cy.get('.page-title').contains('Vistoria')
  });
  

 Given("clico em ENTRADAS",  () => {
    cy.get('#InspectionsVehicle_inspection_type_0').check()
  });
   
  Then("deverei visualizar todas as vistorias de entrada",  () => {
    cy.get('.summary').contains('total')
  });
  
  Given("seleciono SAÍDAS",  () => {
    cy.get('#InspectionsVehicle_inspection_type_1').click()
  });
  
  Given("deverei visualizar todas as saídas de vistorias",  () => {
    cy.get('.summary').contains('total')
  });

  Given("seleciono Excluído",  () => {
    cy.get('#InspectionsVehicle_status_2').click()
  });
  
  Given("deverei visualizar todas vistorias EXCLUÍDAS",  () => {
    cy.get('.summary').contains('total')
  });
  
  Given("clico em entrada consignado",  () => { 
    cy.get('#InspectionsVehicle_inspection_id_0').check()
  });
  
  Given("deverei visualizar todas as Vistoria de veículos consignados",  () => {
    cy.get('.summary').click()
  });

  Given("clico em vistoria de revisão",  () => {
    cy.get('#InspectionsVehicle_inspection_id_2').click()
  });
  
  Given("deverei visualizar todas as Vistorias de revisão de veículos",  () => {
    cy.get('.summary').click()
  });
  
  Given("clico em saída de consignado",  () => {
    cy.get('#InspectionsVehicle_inspection_id_3').click()
  });
  
  Given("deverei visualizar toda as Vistorias de saída de consignado",  () => {
    cy.get('.summary').click()
  });
 
  Given("clico em veículo vendido",  () => {
    cy.get('#InspectionsVehicle_vehicle_status_5').click()
  });

  Given("deverei visualizar todas as Vistorias de veículos vendidos",  () => {
    cy.get('.summary').click()
  });
  
  
  Given("clico em finalizadas",  () => {
    cy.get('#InspectionsVehicle_status_0').click()
  });
  
  Given("deverei visualizar todas as Vistorias finalizadas",  () => {
    cy.get('.summary').click()
  });

  Given("clico em rascunho",  () => {
    cy.get('#InspectionsVehicle_status_1').click()
  });
  
  Given("deverei visualizar todas as Vistorias em rascunho",  () => {
    cy.get('.summary').click()
  }); 

  Given("clico em estoque",  () => {
    cy.get('#InspectionsVehicle_vehicle_status_1').click()
  });

  Given("deverei visualizar todas as Vistorias de veículos em estoque",  () => {
    cy.get('.page-title').contains('Vistoria de veículos')
  });
  
  Given("clico em Devolvido",  () => {
    cy.get('#InspectionsVehicle_vehicle_status_2').click()
  });
  
  Given("deverei visualizar todas as Vistorias de veículos devolvidos",  () => {
    cy.get('.page-title').contains('Vistoria de veículos')
  });

  Given("clico em excluídas - situacao veiculo",  () => {
    cy.get('#InspectionsVehicle_vehicle_status_3').click()
  });
  
  Given("deverei visualizar todas as Vistorias de veiculos excluídos",  () => {
    cy.get('.summary').click()
  });
  
  Given("clico em Pré-venda",  () => {
    cy.get('#InspectionsVehicle_vehicle_status_4').click()
  });
  
  Given("deverei visualizar todas as Vistorias de veículos em Pré-venda",  () => {
    cy.get('.page-title').contains('Vistoria de veículos')
  });

  Given("clico em Vendidos",  () => {
    cy.get('#InspectionsVehicle_vehicle_status_5').click()
  });
  
  Given("deverei visualizar todas as Vistorias de veículos Vendidos",  () => {
    cy.get('.page-title').contains('Vistoria de veículos')
  });
  

  Given("clico em veículos cadastrados",  () => {
    cy.get('#InspectionsVehicle_vehicle_status_0').click()
  });

  Given("deverei visualizar todas as Vistorias de veículos cadastrados",  () => {
    cy.get('.page-title').contains('Vistoria de veículos')
  });
  
Then("apenas as entradas excluidas de vistorias serão visualizadas",  () => {
    cy.get('.summary').should('exist')
  });

Then("apenas as saidas de vistorias ativas serão visualizadas",  () => {
    cy.get('.summary').should('exist')
  });


Then("apenas as saidas de vistorias excluidas serão visualizadas",  () => {
    cy.get('.summary').should('exist')
  });