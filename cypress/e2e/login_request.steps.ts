describe('Login com sucesso', () => {
  it('deve acessar o sistema após o login', () => {
    cy.login();
    cy.visit('/'); // ou a URL interna que quiser testar
    cy.contains('Bem-vindo'); // ou qualquer assertiva pós-login
  });
});