import { Given, When, Then, Before } from "@badeball/cypress-cucumber-preprocessor";
import { Home } from "./elements";
import Gerar from "./GeradorDados";

Given("que eu acessei a página home", () => {
  // Executa antes de todos os testes
  cy.login();
  cy.visit("/")
});

Then("os componentes da página devem ser exibidos corretamente", () => {
  Home.assistaVideo().should('contain', 'Assista ao vídeo')
});

Given("que eu cliquei no menu",  () => {
    Home.botaoMenu().click()
  });

  Given("digito no campo pesquisável Funcionário",  () => {
    cy.get('#filtro-nome').type('Funcionário')
  });

  Given("cliquei em Funcionários",  () => {
    cy.get(':nth-child(5) > #espande > :nth-child(8) > a').click()
  });
 
  Given("deverá aparecer a listagem contendo todos os funcionários",  () => {
    cy.get('#funcionarios-grid_cpess_cod').contains('Funcionário')
});

Given("eu clico em ações",  () => {
    cy.get(':nth-child(15) > [wrap="no-wrap"] > .btn-group > #dropdownMenu1').click()
  });
 
  Given("clico em Visualizar",  () => {
    cy.get(':nth-child(15) > [wrap="no-wrap"] > .btn-group > .dropdown-menu > :nth-child(1) > a').click()
  });
  
  Given("a página é carregada contendo todas as informações do funcionário cadastrado",  () => {
    cy.get('#basic > .modal-dialog > .modal-content > #modal-up-view > .modal-header').contains('Visualizar funcionário')
});
 
Given("clico em Alterar",  () => {
    cy.get(':nth-child(14) > [wrap="no-wrap"] > .btn-group > .dropdown-menu > :nth-child(2) > .update').dblclick({force: true})
    
});

Given("a página é carregada contendo todas as informações do funcionário cadastrado para alterar",  () => {
    cy.get('.page-title').contains('Editar Funcionarios')
});

Given("eu realizo a alterção",  () => {
    cy.get('#Funcionarios_func_ctr').type('Alteração test') 
    cy.get('#Funcionarios_func_email').type('C/ Cypress, durante automação')
    cy.get('#li-tab-funcionario-4 > a').click()
    cy.get('#Funcionarios_func_tipo').select('Não')
});


Given("salvo",  () => {
    cy.get('.col-md-offset-2 > .blue').click()
  });


  Given("o cadastro é alterado com sucesso",  () => {
    cy.get('.display-none > h4').contains('sucesso')
  });
  
  Given("clico em Inativar",  () => {
    cy.get(':nth-child(1) > [wrap="no-wrap"] > .btn-group > .dropdown-menu > :nth-child(4) > a').click({force: true})
  });

  Given("o cadastro é inativado com sucesso",  () => {
    cy.get('.display-none > h4').contains('sucesso')
  });
  

  Given("clico em status",  () => {
    cy.get('.col-md-12 > .btn-group > .btn').click()
  });
  
  Given("clico em inativo",  () => {
    cy.get('.btn-group > .dropdown-menu > :nth-child(3) > a').click()
  });

  Given("a listagem de inativos é carregada",  () => {
    cy.get('#funcionarios-grid_cpess_cod').contains('Funcionário')
  });

  Given("clico em ações",  () => {
    cy.get(':nth-child(1) > [wrap="no-wrap"] > .btn-group > #dropdownMenu1').click()
  });
  
  Given("clico em ativar",  () => {
    cy.get(':nth-child(1) > [wrap="no-wrap"] > .btn-group > .dropdown-menu > :nth-child(3) > a').click({force: true})
  });

  Given("o cadastro é Ativado com sucesso",  () => {
    cy.get('.display-none > h4').contains('sucesso')
  });
  
  Given("eu clico em novo",  () => {
    cy.get('#yw0 > :nth-child(2) > .btn').click()
  });
  
  Given("abre uma página para cadastro",  () => {
    cy.get('.page-title').contains('Incluir Funcionarios')
  });
  
  Given("eu preencho as informações corretamente",  () => {    
    cy.get('#Funcionarios_func_dtadmi').type('01/09/2024')
    cy.get('.ui-datepicker-current-day > .ui-state-default').click()
    cy.get('#Funcionarios_pessoa_pess_nome').type('Teste Automatizado da Silva Cypress')
    cy.get('#Funcionarios_func_cpf').type(Gerar.CPF())
    cy.get('#Funcionarios_func_rg').type(Gerar.CPF())
    cy.get('#Funcionarios_func_dtnasc').type('18/05/1976')
});
 

  Given("clico em proxima",  () => {
    cy.get('#btn-next-tab').click()
});
    
  Given("clico em cargo",  () => {
    cy.get('#Funcionarios_func_cargo').type('Teste Automatizado, com Cypress')
});

  Given("passo a página",  () => {
    cy.get('#btn-next-tab').click()
});

  Given("ando mais uma",  () => {
    cy.get('#btn-next-tab').click()
});

  Given("escrevo o cargo",  () => {
    cy.get('#Funcionarios_func_cargo').type('Teste Automatizado com Cypress')
});

                      
Given("clico em salvar",  () => {
    cy.get('.col-md-offset-2 > .blue').click()
});

Given("clico em Procuração",  () => {
  cy.get('#func_criar_proc').click()
});

Given("clico em é vendedor {string}",  (texto: string) => {
  cy.get('#Funcionarios_func_tipo').select('1')
});

Given("preencho a comissão",  () => {
  // cy.get('#btn_add_tel').click()
  // cy.get('#FuncionariosComissao_0_ateVenda').type('99')
  cy.get('#Funcionarios_func_tipo').select('Não')
});


