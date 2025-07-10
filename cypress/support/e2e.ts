// ***********************************************************
// This example support/e2e.js is processed and
// loaded automatically before your test files.
//
// This is a great place to put global configuration and
// behavior that modifies Cypress.
//
// You can change the location of this file or turn off
// automatically serving support files with the
// 'supportFile' configuration option.
//
// You can read more here:
// https://on.cypress.io/configuration
// ***********************************************************
// cypress/support/e2e.js

import './commands';
import 'cypress-file-upload';

// Centraliza a configuração de exceções não capturadas
Cypress.on('uncaught:exception', (err, runnable) => {
  // Ignora erros relacionados a reCAPTCHA, grecaptcha e yiiactiveform
  if (err.message.includes('captcha') || err.message.includes('yiiactiveform') || err.message.includes('reCAPTCHA')) {
    console.warn('Cypress: Ignorando exceção de reCAPTCHA/captcha/yiiactiveform:', err.message);
    return false; // Retorna false para evitar que o Cypress falhe o teste
  }
  // Permite que outras exceções falhem o teste, como de costume
  return true;
});