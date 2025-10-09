//import { qm } from '../../users/qm';
//import { navbar } from '../../pages/risk/navbar';
//import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';
import { Home } from "../elements";

beforeEach(() => {
    cy.intercept('GET', '/ChatMessages/widget',{  statusCode: 200});
    cy.login();
    cy.visit('/');

//cy.route('**/api/unit').as('loadUnit');
//cy.waitFade();

});

it('Scenario 1:', () => {
    cy.log(`
        GIVEN
            I’m on home page;
        WHEN
            click on menu  
        AND 
            click on Administrativo
        AND
            click on Acessorios
        THEN
            Acessórios screen should be available
    `);
    //cy.viewport(1280, 720);
    cy.get(':nth-child(1) > .menu-nav > #menu-general').click();
    cy.scrollTo('center')
    cy.get('#menuHeader10').click()
    cy.contains('Acessórios').click()
    cy.wait(1000)
    cy.get('.q-table__top').contains(' Novo ').click()
    cy.pause()  
    cy.intercept('GET', 'api/vehicleTypes/?order_by=name&direction=asc&status=true').as('modalAcess');
    cy.wait('@modalAcess');
    cy.get('.q-expansion-item__content > .q-item > .q-item__section > :nth-child(1) > .col-12 > .q-field > .q-field__inner > .q-field__bottom').type('teste')
    cy.get(':nth-child(2) > .col-12 > .q-field > .q-field__inner > .q-field__bottom').type('tst')

});

it.skip('Scenario 2:', () => {
    cy.log(`
        GIVEN
            
        WHEN
          
        THEN
            
    `);

    
});

it.skip('Scenario 3:', () => {
    cy.log(`
        GIVEN
            
        WHEN
            
        THEN
            
    `);

   
});


it.skip('Scenario 4:', () => {
    cy.log(`
        GIVEN
            
        WHEN
            
        THEN
            
    `);

    
});

it.skip('Scenario 5:', () => {
    cy.log(`
        GIVEN
            
        WHEN
            
        THEN
            
    `);

    
});

it.skip('Scenario 6:', () => {
    cy.log(`
        GIVEN
            
        WHEN
            
        THEN
            
    `);

    
});

it.skip('Scenario 7:', () => {
    cy.log(`
    GIVEN
        I’m on ;
    WHEN
        already 
    THEN
        Should be.
    `);

    
    cy.wait('@loadUnit');
    cy.url().should('match', /unit$/);
    cy.get(unit.new).click();
    cy.get(formUnit.label).type('UnitTest6');
    cy.get(formUnit.saveButton).click();
    cy.wait('@postUnit');
    cy.visit('/unit');
    cy.wait('@loadUnit');
    cy.get(unit.tbody).children().last().click();
    cy.wait('@loadProcess');
    cy.url().should('match', /unit\/\d+\/update$/);
    cy.typeInDropdown(formUnit.select, 'Process 01{enter}');
    cy.typeInDropdown(formUnit.select, 'Process 02{enter}');
    cy.get(formUnit.saveButton).click();
    cy.url().should('match', /unit$/);
    cy.get('.Toastify').contains('The unit UnitTest6 has been registered with success!');
});

it.skip('Scenario 8:', () => {
    cy.log(`
    GIVEN
        I’m on unit add page;
    WHEN
        I fill the name with name that already registered.
    THEN
        Shouldn't be possible to save with name that already registered.
     
    `);
    cy.get(navbar.buttons.settings).click();
    cy.get(navbar.buttons.unit).click();
    cy.wait('@loadUnit');
    cy.url().should('match', /unit$/);
    cy.get(unit.new).click();
    cy.get(formUnit.label).type('UnitTest6');
    cy.get(formUnit.saveButton).click();
    cy.wait('@postUnit');
    cy.get('.Toastify').contains('This name is already being used.');
});