import { Given, When, Then, Before } from "@badeball/cypress-cucumber-preprocessor";
import { Home } from "./elements";

Given("que eu acessei a página home", () => {
  // Executa antes de todos os testes
  cy.login(); // <---
  cy.visit('https://hml.revendamais.com.br/application/index.php/home/main');
});

Then("os componentes da página devem ser exibidos corretamente", () => {
  Home.assistaVideo().should('contain', 'Assista ao vídeo')
});

Given("eu clico no ícone Aniversariantes do mês",  () => {
  Home.niverMes().click()
});

Given("que eu cliquei no menu",  () => {
  Home.botaoMenu().click()
});

Then("deverei visualizar uma aba lateral a esquerda", () => {
  Home.menuLateral().should('contain', 'Home')
});

Given("que eu cliquei na agenda compromisso",  () => {
  Home.agendaCompromisso().click()
});

Then("deverá abrir uma aba para inserções de dados", () => {
  Home.filtros().should('contain', 'Filtros')
});

Given("que eu cliquei na agenda telefônica",  () => {
  Home.agendaTelefonica().click()
});

Then("deverá abrir uma aba para inserções de dados telefonicos", () => {
  Home.filtros().should('contain', 'Filtros')
});

Given("que eu cliquei em Chamados",  () => {
  Home.chamados().click()
});

Then("deverei visualizar a listagem contendo todos os chamados", () => {
  Home.tituloChamados().should('contain', 'Chamados')
});

Given("que eu cliquei em Minha Conta",  () => {
  Home.minhaConta().click()
});


Then("deverei visualizar todas as minhas informações", () => {
  Home.tituloMinhaConta().should('contain', 'Minha Conta')
});


 Given("que eu cliquei em Página Inicial",  () => {
  Home.paginaInicial().click()
});

Then("deverei visualizar as informações do Assista ao vídeo", () => {
  Home.assistaVideo().should('contain', 'Assista ao vídeo')
});


Given("que eu cliquei em treinamento",  () => {
  Home.treinamentos().click()
});

Then("deverei visualizar a listagem contendo todos os treinamento", () => {
  Home.tituloTreinamentos().should('contain', 'Central de treinamento')
});

Given("que eu cliquei em Administrativo",  () => {
  cy.wait(2000)
  Home.administrativo().click()
});

Then("deverei visualizar a listagem contendo todas as funcionalidades do Administrativo", () => {
  Home.listagemAdministrativo().should('contain', 'Cidades')
});

Given("que eu cliquei em Acessórios",  () => {
  Home.acessorios().click()
});

Then("deverei visualizar a listagem contendo todas as opções para selecionar", () => {
  Home.filtros().should('contain', 'Filtros')
});

Given("que eu cliquei em Alerta",  () => {
  Home.alerta().dblclick()
});

Then("deverei visualizar as opções do status para selecionar", () => {
  Home.selecionarAlerta().should('contain', 'Status')
});

Given("que eu cliquei em Banco de Imagens",  () => {
  Home.bancoImangens().click()
});

Then("deverei visualizar as opções para selecionar", () => {
  Home.selecionarFiltros().should('contain', 'Utilize os filtros para facilitar sua busca.')
});

Given("que eu cliquei em Banco",  () => {
  cy.get(':nth-child(2) > #espande > :nth-child(1) > a').dblclick()
});

Given("que eu cliquei em Cadastro de Revenda Web",  () => {
  cy.get ('.mnubot:nth-child(2) .mnubot:nth-child(7) > a').click()
  // Home.cadastroRevendaWeb().click()
});

Then("deverei visualizar um formulário para cadastro", () => {
  cy.wait(1000)
  Home.formularioCadastro().should('contain', 'Solicitação de cadastro')
});

Given("que eu cliquei em Cidades",  () => {
  Home.cidades().dblclick()
});

Given("que eu cliquei em Combustíveis",  () => {
  cy.get ('.mnubot:nth-child(2) .mnubot:nth-child(10) > a').dblclick()
  // Home.combustiveis().dblclick()
});

Given("que eu cliquei em Comissões internas",  () => {
  cy.get ('.mnubot:nth-child(2) .mnubot:nth-child(11) > a').dblclick()
  // Home.comissoesInternas().dblclick()
});

Then("deverei visualizar as Comissões internas", () => {
  Home.paginaComissoesInternas().should('contain', 'Comissões internas')
});

Given("que eu cliquei em Cores",  () => {
  Home.cores().dblclick()
});

Then("deverei visualizar as Cores para selecionar", () => {
  Home.selecionarCores().should('contain', 'ID')
});

// Given("que eu cliquei em Cores",  () => {
//   cy.get(':nth-child(2) > #espande > :nth-child(9) > a').dblclick()
// });

Given("que eu cliquei em Domínios",  () => {
  cy.get('.mnubot:nth-child(2) .mnubot:nth-child(13) > a').dblclick()
  // Home.dominios().dblclick()
});

Then("deverei visualizar os Domínios para selecionar", () => {
  Home.selecionarDominios().should('contain', 'Domínios')
});

Given("que eu cliquei em Financeiras",  () => {
  cy.get('.mnubot:nth-child(2) .mnubot:nth-child(14) > a').dblclick()
  // Home.financeiras().dblclick()
});

Then("deverei visualizar todas as informações Financeiras", () => {
  Home.informacoesFinanceiras().should('contain', 'Financeiras')
});

Given("que eu cliquei em Funções do sistema",  () => {
  cy.get('.mnubot:nth-child(2) .mnubot:nth-child(15) > a').dblclick()
  // Home.funcoesSistea().dblclick()
});

Then("deverei visualizar uma listagem contendo todas as Funções do sistema", () => {
  Home.listagemFuncoesSistema().should('contain', 'Funções do sistema')
});

Given("que eu cliquei em Impressos",  () => {
  cy.get('.mnubot:nth-child(2) .mnubot:nth-child(18) > a').dblclick()
  // Home.impressos().dblclick()
});

Then("deverei visualizar uma listagem contendo todos os Impressos", () => {
  Home.listagemImpressos().should('contain', 'Título do Impresso')
});

Given("que eu cliquei no ícone Financeiro",  () => {
  Home.financeiro().click()
});

Then("deverei visualizar uma listagem contendo todas as Movimentação contas", () => {
  Home.listagemMovimentacaoContas().should('contain', 'Exibindo')
});

Given("que eu cliquei no ícone Integrador",  () => {
  Home.integrador().click()
});

Then("deverei visualizar uma página contendo Teste de conexão com os portais", () => {
  cy.get('#main > :nth-child(6) > .btn').should('contain', 'Testar')
});

Given("que eu cliquei no ícone Avaliação",  () => {
  Home.avaliacao().click()
});

Then("deverei visualizar uma página contendo Avaliação de veículo", () => {
  Home.paginaAvaliacao().should('contain', 'Avaliação de veículo')
});

Given("que eu cliquei no ícone NFe",  () => {
  Home.notaFiscal().click()
});

Then("deverei visualizar uma página contendo a listagem de Notas Fiscais", () => {
  Home.listagemNotaFiscal().should('contain', 'Notas Fiscais')
});

Given("que eu cliquei no ícone CRM",  () => {
  Home.crm().click()
});

Then("deverei visualizar uma página contendo a listagem de Oportunidades", () => {
  //Home.listagemOportunidades().should('contain', 'Oportunidades')verificar regra se criar novo testes para validar com permissao ao CRM
});




































































































































































































// Then("eu deverei visualizar toda a listagem de aniversariantes do mês", () => {
//   cy.get('.summary').should('contain', 'Exibindo')
// });


// Given("eu clicar no botão fale conosco", () => {
//   cy.get(':nth-child(9) > .item-container').click()
// });

// Given("no ícone Veículos no estoque", () => {
//   cy.get('.fa-car-side').click()
// });

// Then("deverei visualizar toda a listagem de veículos no estoque", () => {
//   cy.get('.summary').should('contain', 'Exibindo')
// });

// Given("deverá abrir um modal com a frase Nada disso... é outra coisa", () => {
//   cy.get('#downshift-7-item-4').click()
// });

// Given("deverá abrir um caixa para escrever o texto", () => {
//   cy.get('.sc-bAeIUo').should('be.visible')
// });

// Given("eu digitar o texto {string}", (texto: string) => {
//   cy.get('.sc-bAeIUo').type(texto)
// });

// Given("eu clicar em enviar", () => {
//   cy.get('.primary').click()
// });

// Then("deverei visualizar o texto mensagem enviada com sucesso", () => {
//   //checar
// });

// When("eu clicar no botão CADEC", () => {
//   cy.get(':nth-child(6) > .item-container').click()
// });

// Then("deverei ser redirecionada para a página da CADEC", () => {
//   //checar
// });

// When("eu clicar no botão seja um parceiro agrícola", () => {
//   cy.get(':nth-child(7) > .item-container').click()
// });

// Given("deverei ser redirecionado para a página de preencher o formulário", function () {
//   cy.get('.sc-jnlKLf > h2').should('contain', 'Preencher formulário')
// });

// Then("deverei ser redirecionado para a página seja um parceiro agrícola", () => {
//   //checar
// });

// When("eu clicar no botão Quero receber uma proposta", () => {
//   cy.get('.Button__StyledButton-sc-12lsl5w-0').click()
// })

// Given("eu clicar no botão configurações", () => {
//   cy.get(':nth-child(8) > .item-container').click()
// });

// Given("eu clicar em Seja um Parceiro Agrícola", () => {
//   cy.get(':nth-child(7) > .item-container').click()
// });

// Then("deverá abrir a página contendo o botão Quero Receber uma Proposta", () => {
//   // checar
// });

// Given("eu clicar em informar tipo", () => {
//   //click?
// });

// Given("eu clico em nossa essência devo visualizar item qualidade", () => {
//   cy.get('.active label').should('contain', 'qualidade')
//   cy.get('.sc-hdPSEv').should('contain', 'qualidade')
//   cy.get('.active > .label').should('contain', 'nossa essencia')
//   cy.get('.sc-fYxtnH > :nth-child(1)').should('contain', 'qualidade')
//   cy.get('.sc-fYxtnH > :nth-child(2)').should('contain', 'segurança')
//   cy.get('.sc-fYxtnH > :nth-child(3)').should('contain', 'integridade')
//   cy.get(':nth-child(1) > .sc-tilXH > .list-item-content > .list-item-heading').should('contain', 'qualidade')
// });

// Given("Filtrar dados dos lotes ", () => {
//   cy.get('.icon-flock').should('be.visible')
// });

// When("o usuário clica no botão de filtro da tabela", () => {
//   cy.get('.filter-btn').click()
// });

// Then("o modal de filtro está visível", () => {
//   cy.get('.filter-modal').should('be.visible')
// });

// When("o usuário preenche o campo de busca com {string}", (text: string) => {
//   cy.get('.search-input').type(text)
// });

// When("o usuário seleciona a opção {string} no dropdown de filtros", (option: string) => {
//   cy.get('.filter-dropdown').select(option)
// });

// When("o usuário clica no botão de aplicar filtro", () => {
//   cy.get('.apply-filter-btn').click()
// });

// Then("a tabela de informações é atualizada com os dados filtrados contendo {string} e {string}", (text: string, days: string) => {
//   cy.get('.info-table')
//     .should('be.visible')
//     .and('contain', text)
//     .and('contain', days)
// });

// When("o usuário clica no botão de visualizar detalhes da primeira linha da tabela", () => {
//   cy.get('.info-table-row:first-of-type .details-btn').click();
// });

// Then("o modal de detalhes está visível", () => {
//   cy.get('.details-modal').should('be.visible')
// });

// Then("as informações detalhadas são exibidas corretamente", () => {
//   cy.get('.details-modal')
//     .should('contain', 'Informações detalhadas')
//     .and('contain', 'Produto: banana')
//     .and('contain', 'Data: 20/03/2023')
//     .and('contain', 'Quantidade: 100')
// });

// When("eu clico no botão de lotes", () => {
//   cy.get('.icon-flock').click()
// });

// Then("eu devo ser o redirecionado para a página de lotes", () => {
//   cy.get('.sc-jnlKLf > h2')
// });

// Given("eu clico no botão de visualizar detalhes da primeira linha da tabela de informações", function () {
//   cy.wait(3000)
//   elements.detailsBtn().click()
// });

// Given("eu clico no campo {string}", (titulo: string) => {
//   cy.contains(titulo).click()
// });

// Given("eu devo ver a tabela de informações atualizada com os lotes abertos", () => {
//   cy.get('.sc-jqCOkK').should('be.visible')
// });

// Given("eu devo ver a tabela de informações atualizada com os lotes fechados", () => {
//   cy.get('.sc-jqCOkK').should('be.visible')
// });

// Given("deverá abrir um modal contendo milho, soja e sorgo como opção", function () {
//   //checar
// });

// Given("eu clicar em milho seco", function () {

// });

// Given("eu clicar em volume disponível", function () {
//   return "pending";
// });

// Given("deverei ser redirecionado para a página perfil e configurações", () => {
//   //checar
// });

// Given("eu clicar em dados pessoais", function () {
//   cy.get('.sc-fYxtnH > :nth-child(1)').click()
// });

// Given("deverei ver meu dados pessoais", function () {
//   cy.get('h4').should('contain', 'Dados pessoais')
// });

// Given("eu clicar em dados da conta", function () {
//   cy.get('.sc-fYxtnH > :nth-child(2)').click()
// });

// Given("deverei ver o campo telefone celular", function () {
//   cy.get(':nth-child(3) > :nth-child(2) > .Button__StyledButton-sc-12lsl5w-0').should('be.visible')
// });

// Given("eu clicar em informações legais", function () {
//   cy.get(':nth-child(3) > .label').click()
// });

// Given("dverei ver os itens termos de uso, politica de privacidade e resumo da polít. de privaciodade", function () {
//   cy.get('.sc-fYxtnH > :nth-child(1)').should('be.visible')
//   cy.get('.sc-fYxtnH > :nth-child(2)').should('be.visible')
//   cy.get('.sc-fYxtnH > :nth-child(3)').should('be.visible')
// });

// Given("eu clicar em termos de uso", () => {
//   cy.get('.sc-fYxtnH > :nth-child(1)').click()
// });

// Given("deverei ver o documento termos de uso na tela", () => {
//   cy.get(':nth-child(2) > .description > p').should('be.visible')
// });

// Given("eu clicar em politica de privacidade", ()=> {
//   cy.get('.sc-fYxtnH > :nth-child(2)').click()
//   });

//   Given("deverei ver o documento politica de privacidade na tela", ()=> {
//     cy.get('.sc-ESoVU > .sc-hzDkRC > .container-content > .container-inner').should('be.visible')
//     });

//     Given("eu clicar em resumo da política de privacidade", ()=> {
//       cy.get('.sc-fYxtnH > :nth-child(3)').click()
//       });

//       Given("deverei ver o documento resumo da política de privacidade na tela", () => {
//         cy.get('.sc-ESoVU > .sc-hzDkRC > .container-content > .container-inner').should('be.visible')
//         });
// Given("deverei ser redirecionado para a tela contendo a frase Sugestões? Precisa de ajuda?", () => {
//   //checar
// });
