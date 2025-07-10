# language: pt

Funcionalidade: Tela de Login

  Como cliente da RevendaMais
  Quero me logar
  Para visualizar minhas informações

  Contexto:
    Dado que eu acessei a página de login

  # Esquema do Cenário: Autenticar múltiplos usuários
  # cenário usado para todos os logins válidos, basta descomentar a tabela de Exemplos.
  Esquema do Cenário: Autenticação válida de usuário
    Quando eu digitar o EMAIL "<email>"
    E a senha "<senha>"
    E clico em entrar
    Então a página de perfil será exibida com a mensagem: "VOCÊ ESTÁ EM AMBIENTE DE HOMOLOGAÇÃO"

    Exemplos:
      | email                                  | senha      |
      | orlando.junior@revendamais.com.br      | Loj@101010 |
      #| tania.adriana.drumond@life.com         | Loj@_1010! |
      #| francisca-aparicio89@sgstelecom.com.br | Loja_1010! |
      #| rita-assis85@unitau.com.br             | Loj@_1010! |
      #| marcela_dacunha@eletroaquila.net       | JZFqe1lyBt@!| # Exemplo com senha diferente, cuidado!

  Cenário: Tentativa de login com usuário inexistente
    Quando eu digitar o EMAIL "testador@revendamais.com.br"
    E a senha "Loj@101010"
    E clico em entrar
    Então a página deve exibir a mensagem: "Usuário não encontrado ou senha incorreta"

  Cenário: Tentativa de login com senha inválida
    Quando eu digitar o EMAIL "orlando.junior@revendamais.com.br"
    E a senha "JZFqe1ly123"
    E clico em entrar
    Então a página deve exibir a mensagem: 'Senha incorreta ou usuário não encontrado.'

  Cenário: Usuário esqueceu a senha
    Quando eu clicar em esqueci minha senha
    Então a página deverá ser carregada