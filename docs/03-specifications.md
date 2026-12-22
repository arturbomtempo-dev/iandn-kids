<a name="specifications"></a>

# 3. Especificações do Projeto

Este capítulo apresenta as especificações do projeto, incluindo as histórias de usuário e os requisitos funcionais e não funcionais que detalham o escopo da solução.

## 3.1. Histórias de Usuário

Com base na análise das personas, foram identificadas as seguintes histórias de usuário:

| Eu como...                              | Quero/preciso...                                                      | Para...                                                                     |
| --------------------------------------- | --------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| Responsável pela criança                | Criar cronograma de horários e visualizar dicas de atividades lúdicas | Diminuir o tempo que meu filho(a) passa em aparelhos eletrônicos            |
| Profissional ligado à educação infantil | Divulgar dicas e atividades lúdicas para realizar com as crianças     | Contribuir na diminuição do tempo que elas passam nos aparelhos eletrônicos |

## 3.2. Requisitos Funcionais

Os [requisitos funcionais](https://pt.wikipedia.org/wiki/Requisito_funcional) correspondem a uma funcionalidade que deve estar presente na plataforma.

| ID     | Descrição do requisito                                                                                        | Prioridade |
| ------ | ------------------------------------------------------------------------------------------------------------- | ---------- |
| RF-001 | O sistema deve permitir o cadastro de usuário                                                                 | Alta       |
| RF-002 | O sistema deve permitir o login de usuários cadastrados                                                       | Alta       |
| RF-003 | O sistema deve permitir a atualização dos dados de um usuário cadastrado                                      | Média      |
| RF-004 | O sistema deve permitir a exclusão de usuários cadastrados                                                    | Média      |
| RF-005 | O sistema deve permitir a criação de postagens por um usuário cadastrado                                      | Alta       |
| RF-006 | O sistema deve permitir a atualização dos dados das postagens criadas por um usuário cadastrado               | Média      |
| RF-007 | O sistema deve permitir a exclusão das postagens criadas por um usuário cadastrado                            | Média      |
| RF-008 | O sistema deve permitir a exibição de todas as postagens cadastradas                                          | Alta       |
| RF-009 | O sistema deve permitir a filtragem das postagens cadastradas por palavra-chave                               | Baixa      |
| RF-010 | O sistema deve permitir contatar os desenvolvedores do projeto                                                | Baixa      |
| RF-011 | O sistema deve permitir que o usuário cadastrado monte a rotina do seu filho                                  | Alta       |
| RF-012 | O sistema deve permitir a criação das tarefas da rotina pelo usuário cadastrado                               | Alta       |
| RF-013 | O sistema deve permitir a atualização das tarefas da rotina criada pelo usuário cadastrado                    | Média      |
| RF-014 | O sistema deve permitir a exclusão das tarefas da rotina criada pelo usuário cadastrado                       | Média      |
| RF-015 | O sistema deve permitir a filtragem das tarefas da rotina pelo nome                                           | Baixa      |
| RF-016 | O sistema deve permitir a visualização de informações sobre o projeto e a equipe                              | Baixa      |
| RF-017 | O sistema deve permitir que o usuário navegue facilmente entre as telas através de um menu                    | Alta       |
| RF-018 | O sistema deve permitir que os usuários autenticados acessem apenas suas informações cadastradas              | Média      |
| RF-019 | O sistema deve fornecer um chatbot para auxiliar os usuários com dúvidas relacionadas à educação das crianças | Baixa      |
| RF-020 | O sistema deve enviar notificações por e-mail aos usuários cadastrados quando uma nova postagem for criada    | Baixa      |

> **Observação:** o RF-013 não foi implementado na versão entregue. As tarefas da rotina podem ser criadas, listadas, filtradas e excluídas, mas não editadas.

## 3.3. Requisitos Não Funcionais

Os [requisitos não funcionais](https://pt.wikipedia.org/wiki/Requisito_n%C3%A3o_funcional) correspondem a uma característica técnica, seja de usabilidade, desempenho, confiabilidade, segurança ou outra.

| ID      | Descrição do requisito                                                                                        | Prioridade |
| ------- | ------------------------------------------------------------------------------------------------------------- | ---------- |
| RNF-001 | O sistema deve ser responsivo, adequando-se a diversos tamanhos de tela                                       | Alta       |
| RNF-002 | O sistema deve ser compatível com diversos navegadores                                                        | Média      |
| RNF-003 | O sistema deve ser acessível para diversos perfis de usuários, permitindo o acesso de pessoas com deficiência | Alta       |
| RNF-004 | O sistema deve ser otimizado para mecanismos de busca (SEO), facilitando que as páginas sejam encontradas     | Baixa      |
| RNF-005 | O sistema deve manter uma boa consistência visual                                                             | Média      |
| RNF-006 | O sistema deve possuir uma navegação de fácil acesso, aumentando a inclusão de diversas faixas etárias        | Alta       |
| RNF-007 | O sistema deve ter páginas leves, com carregamento rápido                                                     | Média      |
| RNF-008 | O sistema deve ser modular, com facilidade para manter e atualizar o código                                   | Alta       |
