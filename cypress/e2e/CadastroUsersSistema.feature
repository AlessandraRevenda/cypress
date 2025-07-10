#language: pt

#RevendaMais

    Funcionalidade: Tela de cadastro de Usuário
    Como cliente da RevendaMais
    Quero criar usuários 
    Para meus funcionários 
    Para que seja possível eles realizarem transações 

    Contexto:
    Dado que acessei o sistema
    E que eu clico em menu 
    E digito usuários no campo de pesquisa
    E clico em usuários
    Então deverei visualizar a listagem de usuários
            
    Cenário: Validar a visualização do formulário de cadastro de usuários    
    Quando eu clico em novo
    Então deverei visualizar um formmulário para cadastro de novos usuários

    Esquema do Cenário: Cadastrar múltiplos usuários no sistema
            Dado eu clico em novo
            E eu digitar o nome "<nome>"
            * digitar o email "<email>"
            * digitar o senha "<senha>"
            * digitar no campo observação "Usuário criado com teste automatizado por Cypress"
            Quando clico em salvar
        

            Exemplos:             
            | CPF            | email                                  | nome                                | senha      |
            | 480.388.329-73 | mariane.ayla.barbosa@br.nestle.com     | Mariane Ayla Barbosa                | Loja_1010! |
            | 504.002.279-40 | marcela_dacunha@eletroaquila.net       | Marcela Benedita da Cunha           | Loj@_1010! |
            | 447.224.199-49 | tania.adriana.drumond@life.com         | Tânia Adriana Drumond               | Loj@_1010! |
            | 859.513.989-08 | francisca-aparicio89@sgstelecom.com.br | Francisca Giovana Catarina Aparício | Loja_1010! |
            | 130.639.828-22 | rita-assis85@unitau.com.br             | Rita Isis Rebeca Assis              | Loj@_1010! |
            