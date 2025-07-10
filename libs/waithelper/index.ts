export class WaitHelper {
  public static padrao(): Cypress.Chainable<undefined> {
    return cy.wait(3000);
  }
}
