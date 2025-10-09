import { Given, When, Then, Before } from "@badeball/cypress-cucumber-preprocessor";
import { Clientes } from "./elements";
import { faker, fakerID_ID } from '@faker-js/faker';
import Gerar from './GeradorDados';

Given("que eu acessei a página home", () => {
  // Executa antes de todos os testes
  cy.login();
  cy.visit('/')
});

Then("os componentes da página devem ser exibidos corretamente", () => {
  cy.get('h1').should('contain', 'HOMOLOGAÇÃO')
});

Given("eu clico no ícone Clientes",  () => {
    Clientes.clientes().click()
    cy.wait(2000)
});

  Then("eu deverei visualizar toda a listagem Clientes", () => {
    Clientes.listagemClientes().should('contain', 'Clientes')
});

Given("eu clico no cliente Teste Automatizado Da Silva Cypress	",  () => {
  cy.get(':nth-child(7) > :nth-child(5) > a').click()
});

Then("eu deverei visualizar um modal contendo suas informações", () => {
  cy.wait(1000)
  Clientes.modalInformacoes().should('contain', 'Visualizar Cliente')
});

Given("digito no campo pesquisável {string}",  (texto:string) => {
  Clientes.campoPesquisavel().type(texto)
});

Given("eu clicar em buscar",  () => {
  Clientes.botaoBuscar().click()
});

Then("eu deverei visualizar a informação referente a pesquisa selecionada", () => {
  Clientes.informacaoDaPesquisa().should('contain', 'Teste Automatizado Da Silva Cypress')
});

Given("clico no botão Novo",  () => {
  Clientes.botaoNovo().click()
});

Then("eu deverei visualizar uma ficha para inclusão de novos clientes", () => {
  Clientes.fichaNovoCliente().should('contain', 'Incluir')
});

Then("deverei preencher todas as informações corretamente", () => {
  Clientes.clienteCpf().type(Gerar.CPF())
  Clientes.nomeCompleto().type(Gerar.NomeCompleto)
  Clientes.clienteRg().type(Gerar.CPF())
  Clientes.nomeDaMae().type(Gerar.NomeCompleto)
  Clientes.clienteEmail().type(faker.internet.email())
  Clientes.naturalidade().type(faker.location.city())
  Clientes.dataNascimento().type(faker.date.birthdate().toLocaleDateString())
  Clientes.sexo().type(faker.person.gender())
  Clientes.estadoCivil().type(faker.person.sexType())
  Clientes.profissao().type(faker.person.jobTitle())
  Clientes.cnh().type(Gerar.CPF())
  Clientes.dataVencimentoCnh().type(faker.date.future().toLocaleDateString())
  Clientes.campoAdicional().type('cliente de teste automatizado gerado com cypress')
  Clientes.botaoSalvar().click()
});

When("eu clico no cliente Teste Automatizado Da Silva Cypress",  () => {
  cy.get(':nth-child(7) > :nth-child(5) > a').click()
  
  });