Feature: Login via API no sistema RevendaMais

  Como um usuário autenticado
  Quero autenticar via requisição
  Para acessar funcionalidades do sistema sem passar pelo formulário

  Background:
    Dado que estou autenticado via API

  Scenario: Acesso à área autenticada
    Quando eu visito a página principal
    Então eu devo ver a interface do sistema carregada corretamente
