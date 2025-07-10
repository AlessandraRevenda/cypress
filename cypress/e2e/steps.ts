// import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
// import { WaitHelper } from "../../libs/waithelper/index";
// import { elements } from './elements';

// When("clico no botão de filtro da tabela", () => {
//   elements.filterBtn().click();
// });

// Then("o modal de filtro deve ser exibido", () => {
//   elements.filterModal().should('be.visible');
// });

// When("preencho o campo de busca com {string}", (searchTerm: string) => {
//   elements.searchInput().type(searchTerm);
// });

// When("seleciono a opção {string} no dropdown de filtros", (filterOption: string) => {
//   elements.filterDropdown().select(filterOption);
// });

// When("clico no botão de aplicar filtro", () => {
//   elements.applyFilterBtn().click();
// });

// Then("a tabela de informações deve ser atualizada com os dados filtrados", () => {
//   elements.infoTable().should('be.visible').and('contain', 'banana').and('contain', '7 dias');
// });

// When("clico no botão de visualizar detalhes da primeira linha da tabela", () => {
//  elements.detailsBtn().click();
// });

// Then("o modal de detalhes deve ser exibido", () => {
//   elements.detailsModal().should('be.visible');
// });

// Then("as informações detalhadas devem ser exibidas corretamente", () => {
//   elements.detailsModal()
//     .should('contain', 'Informações detalhadas')
//     .and('contain', 'Produto: banana')
//     .and('contain', 'Data: 20/03/2023')
//     .and('contain', 'Quantidade: 100');
// });