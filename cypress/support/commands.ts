import 'cypress-file-upload';
import './e2e';

//reCaptcha

Cypress.on('uncaught:exception', (err, runnable) => {
  if (
    err.message.includes('grecaptcha') ||
    err.message.includes('yiiactiveform') ||
    err.message.includes('No reCAPTCHA clients exist.')
  ) {
    return false; // ignora esses erros e não falha o teste
  }
});

// Esta é a parte ESSENCIAL para corrigir o erro TypeScript
declare global {
  namespace Cypress {
    interface Chainable {
      /**
       * Realiza o login na aplicação.
       * @param email O email do usuário.
       * @param password A senha do usuário.
       */
      login(email: string, password: string): Chainable<null>;
      // Se você tiver outros comandos customizados, declare-os aqui também
    }
  }
}
// Login

Cypress.Commands.add('login', () => {
  cy.session('login-session', () => {
    cy.request('GET', 'https://hml.revendamais.com.br/application/index.php/site/login/4')
      .then((response) => {
        const $html = Cypress.$(response.body);

        const csrfToken = $html.find('input[name="YII_CSRF_TOKEN"]').val();

        // Verifica se encontrou o token
        if (!csrfToken) {
          throw new Error('CSRF token não encontrado na página de login.');
        }

        cy.request({
          method: 'POST',
          url: 'https://hml.revendamais.com.br/application/index.php/site/login/4',
          form: true,
          followRedirect: true,
          body: {
            'YII_CSRF_TOKEN': csrfToken,
            'LoginForm[username]': 'orlando.junior@revendamais.com.br',
            'LoginForm[password]': 'Orlando@1212',
          },
        }).then((res) => {
          expect(res.status).to.eq(200);
        });
      });
  }, {
    validate: () => {
      //cy.getCookie('auth_key').should('exist'); // ou o cookie correto da sua sessão
    },
  });
});

// Certifique-se de que este arquivo (commands.ts) é importado em cypress/support/e2e.ts (ou index.ts/js)
// Ex: import './commands';