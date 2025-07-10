/// <reference types="cypress" />

declare namespace Cypress {
  interface Chainable {
    /**
     * Realiza login na aplicação com credenciais padrão.
     */
    login(): Chainable<void>;
  }
}