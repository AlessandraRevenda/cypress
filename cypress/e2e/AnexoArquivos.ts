import { Given, When, Then, Before } from "@badeball/cypress-cucumber-preprocessor";
import { Home } from "./elements";
import { Veiculos } from "./elements";
import { Clientes } from "./elements";
import { CadastroDeProdutos } from "./elements";

Given("que eu acessei a página home", () => {
  // Executa antes de todos os testes
  cy.login();
  cy.visit("/")
});


Given("abre o pop-up", () => {
  cy.get('.mb-4').should('contain', 'Qual')
  // cy.get('#ratingModalLabel').should('contain','Avaliação')

});


Given("eu clico no número 10", () => {
  cy.get('.btn-10').click()

});

Given("clico em enviar", () => {
  cy.get('#send-rating').click()
  cy.get('#successModal > .modal-dialog > .modal-content > .modal-body > :nth-child(3) > .btn').click()

});


Then("os componentes da página devem ser exibidos corretamente", () => {
  Home.assistaVideo().should('contain', 'Assista ao vídeo')
});

Given("que eu clico no ícone Clientes", () => {
  Clientes.clientes().click()
  cy.wait(2000)
});

Given("a página é carregada com a listagem de clientes", () => {
  cy.get('.summary').should('contain', 'Exibindo')
});

Given("eu clico em ações", () => {
  cy.get(':nth-child(3) > [wrap="no-wrap"] > .btn-group > #dropdownMenu1').click()

});
Given("clico em visualizar", () => {
  cy.get(':nth-child(3) > [wrap="no-wrap"] > .btn-group > .dropdown-menu > :nth-child(1) >').click()
});

Given("abre um modal contendo informações do cliente", () => {
  cy.get(':nth-child(3) > .modal-title').should('contain', 'Visualizar Cliente')
});

Given("eu clico em arquivos do cliente", () => {
  cy.get('.tabbable-custom > .nav > :nth-child(6) > a').click()
  cy.wait(5000);
});

Given("abre um modal para inserção de arquivos", () => {
  cy.get('.alert-warning').should('contain', 'Arquivos aceitos')
});

Given("eu clico na inserção de arquivos", () => {
  cy.get('*[id^="fileupload-"]').click()
  // cy.get('#fileupload-9221408-C').click()
});

Given("insiro arquivos C", () => {
  cy.get('.accordion-toggle').click()
  cy.get('.accordion-toggle').click({ force: true })
  cy.get('*[id^="fileupload-"]').selectFile(`cypress/support/teste.png`, { force: true })
});

Given("o arquivo é inserido com sucesso", () => {
  cy.get(':nth-child(1) > .small').should('contain', 'png')
});

Given("que eu clico no ícone Financeiro", () => {
  cy.get('#menuOptions > :nth-child(3) > a').click()
});

Given("a página é carregada com a listagem financeira", () => {
  cy.get('.summary').should('contain', 'Exibindo')
});

Given("que eu clico em ações", () => {
  cy.get(':nth-child(2) > [wrap="no-wrap"] > .btn-group > .btn').click()
});

Given("eu clico em doc", () => {
  cy.get('#MovimentacaoContas_extended_search').type('9')
  cy.get('a[class="btn blue"]').click()
  cy.wait(2000)
  cy.get(':nth-child(1) > :nth-child(13) > a > .fa').click()
});


Given("clico em arquivos", () => {
  cy.wait(5000)
  cy.get('.accordion-toggle').first().click()
});

Given("eu clico pra enviar arquivos", () => {
  cy.get('*[id^="fileupload-"]').click({ force: true })
  cy.get('*[id^="fileupload-"]').selectFile(`cypress/support/teste.png`, { force: true })

});

Given("que eu clico no ícone Veículos", () => {
  Veiculos.iconeVeiculos().click()
});

Given("a página é carregada com a listagem de veículos", () => {
  cy.get('.summary').should('contain', 'Exibindo')
});

Given("eu clico em modelo", () => {
  cy.get('.odd').first().get('td').find('a').eq(1).click({ force: true })
});

Given("abre um modal com informações do veículo", () => {
  cy.get('#basic > .modal-dialog > .modal-content > #modal-up-view > .modal-header').should('contain', 'Dados do veículo')
});


Given("clico em arquivos do veículo", () => {
  cy.get('#focus-here > :nth-child(3) > a').click()
  cy.get('*[id^="accordion-"]').first().click({ force: true })
});

Given("que eu insiro os arquivos", () => {
  cy.get('*[id^="fileupload-"]').first().click({ force: true })
  cy.get('*[id^="fileupload-"]').first().selectFile(`cypress/support/teste.png`, { force: true })

});

Given("eu clico em enviar mais arquivos", () => {
  cy.get('*[id^="fileupload-"]').first().click({ force: true })
  cy.get('*[id^="fileupload-"]').first().selectFile(`cypress/support/teste.png`, { force: true })

});

Given("clico em arquivos do cliente", () => {
  cy.get('.nav > .active > a').click()
  cy.get('.tabbable-custom > .nav > :nth-child(6) > a').click()
});

Given("cliquei em visualizar", () => {
  cy.get('.fa-eye').last().click({ force: true })
});

Given("o arquivo é inserido é visualizado com sucesso", () => {
  cy.get('#doc_img').should('be.visible')
});


Given("clico em renomear", () => {
  cy.wait(5000)
  cy.get('.accordion-toggle').click()
  cy.contains('a', 'Renomear').click()
});

Given("renomeio o arquivo", () => {
  cy.get('#name-file').type('Cypress')
});


Given("clico em salvar", () => {
  cy.get('#renameModal > .modal-dialog > .modal-content > .modal-footer > .btn-primary').click()
});

Given("o arquivo é renomeado com sucesso", () => {
  cy.get('*[id^="name-file-view-"]').should('be.visible')
});

Given("clico em excluir", () => {
  cy.get('.accordion-toggle').click()
  cy.get('a[title="Excluir"').first().click()
});


Given("clico em sim no modal aberto", () => {
  cy.get('.confirm').click()
});


Given("o arquivo é excluído com sucesso", () => {
  cy.reload()
  cy.get('#doc_img').should('not.exist')
});


Given("eu clico em enviar mais arquivos na tela Financeiro", () => {
  cy.get('*[id^="fileupload-"]').first().click({ force: true })
  cy.get('*[id^="fileupload-"]').first().selectFile(`cypress/support/teste.png`, { force: true })
});

Given("clico em visualizar arquivo", () => {
  cy.get('.fa-eye').last().click({ force: true })
});

Given("clico em renomear arquivo", () => {
  cy.get('a[title="Renomear arquivo"]').first().click()
});

Given("clico em salvando", () => {
  cy.get('[style="display: block;"] > .modal-dialog > .modal-content > .modal-footer > .btn-primary').click()
});

Given("o arquivo inserido é renomeado com sucesso", () => {
  cy.get('*[id^="documents-list-"]').first().should('be.visible')
});


Given("clico em excluir arquivo", () => {
  cy.get('a[title="Excluir"').first().click({ force: true })
});

// Given("digito teste automatizado com Cypress", () => {
//   // cy.get('.swal2-input').click()
//   cy.get('.swal2-input').type('Teste Automatizado com Cypress')
// });

Given("clico em confirma", () => {
  cy.get('.swal2-input')?.last().type('Test Cypress', { force: true })
  cy.get('.swal2-confirm').click()
  cy.reload()
})


When("que eu clico em visualizar arquivo", () => {
  cy.get('.accordion-toggle').first().click({ force: true })
  cy.get('a[title="Visualizar imagem"]').first().click()
});

Then("o arquivo é visualizado com sucesso", () => {
  cy.get('#doc_img').should('exist')
});

When("que eu clico em renomear arquivo do veículo", () => {
  cy.get('.accordion-toggle').first().click({ force: true })
      cy.get('a[title="Renomear arquivo"]').first().click({force: true})
      cy.get('#name-file').type('Cypress Test')
      cy.get('[style="display: block;"] > .modal-dialog > .modal-content > .modal-footer > .btn-primary').click()
   });
Given("o arquivo do veículo é renomeado com sucesso", () => {
  cy.get('*[id^="documents-list-"]').first().should('be.visible')
});


When("que eu clico em excluir arquivo do veículo", () => {
  cy.get('.accordion-toggle').first().click({ force: true })
  cy.get('a[title="Excluir"').first().click({ force: true })
  cy.get('.confirm').click()
  cy.reload()
});

Then("o arquivo do veículo é excluído com sucesso", () => {
  cy.get('#doc_img').should('not.exist')
});
