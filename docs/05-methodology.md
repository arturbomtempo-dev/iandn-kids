<a name="methodology"></a>

# 5. Metodologia

Este capítulo apresenta a organização do grupo, as ferramentas empregadas durante o projeto, a gestão das tarefas e o fluxo de controle de versão adotado.

## 5.1. Ferramentas

| Ambiente                                           | Plataforma         | Justificativa                                                                                                                                             | Link de acesso                                                                                                                                                                                                                                                                                                                                                                         |
| -------------------------------------------------- | ------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Elaboração do fluxo de perguntas para a entrevista | Miro               | O Miro permite colaboração visual e estruturação de ideias para facilitar o processo                                                                      | [Quadro no Miro](https://miro.com/app/board/uXjVKWCUtpI=/)                                                                                                                                                                                                                                                                                                                             |
| Repositório de código e gerenciamento de tarefas   | GitHub             | O GitHub oferece controle de versão e colaboração eficiente para o desenvolvimento de código, além do GitHub Projects para organizar as tarefas da equipe | [Repositório](https://github.com/arturbomtempo-dev/iandn-kids)                                                                                                                                                                                                                                                                                                                         |
| Hospedagem do site e da API                        | Vercel             | A Vercel oferece hospedagem gratuita com excelente desempenho para sites estáticos e funções serverless                                                   | Indisponível                                                                                                                                                                                                                                                                                                                                                                           |
| Prototipagem do site                               | Figma              | O Figma oferece prototipagem de sites com ótimas funcionalidades, desempenho e é gratuito                                                                 | [Wireframe](https://www.figma.com/file/VYJuUgPqb4IjK8J1MbaY9Y/I%26N-Kids---Wireframe?type=design&node-id=0%3A1&mode=design&t=gQdlTpqRGvfZo1w2-1) e [protótipo](https://www.figma.com/proto/Guq0tgZuSuHLZxZ9ACfE05/I%26N-Kids?node-id=1262-1052&t=W9xAbecl2j5p8EZY-0&scaling=min-zoom&content-scaling=fixed&page-id=1262%3A150&starting-point-node-id=1262%3A1052&show-proto-sidebar=1) |
| Processo de Design Thinking, logotipo e user flow  | Canva              | O Canva facilita a criação de materiais visuais, como o processo de Design Thinking, o logotipo e o fluxo de telas                                        | [Design Thinking](design-thinking-process.pdf), [logotipo](../client/assets/images/logo.png) e [user flow](diagrams/user-flow.png)                                                                                                                                                                                                                                                     |
| Codificação do projeto                             | Visual Studio Code | O VS Code é um editor de código leve, altamente personalizável e repleto de recursos que aumentam a produtividade dos desenvolvedores                     | [code.visualstudio.com](https://code.visualstudio.com)                                                                                                                                                                                                                                                                                                                                 |

## 5.2. Gestão do Projeto

O grupo da I&N KIDS é composto por seis membros, distribuídos da seguinte forma:

- **Scrum Master:** Julia Rodrigues Cronenberger
- **Product Owner:** Artur Bomtempo Colen
- **Desenvolvedores:** Artur Bomtempo Colen, Davi Gonçalves Ayres Lanna, Leticia Paulinelli Costa Marini, Lucas Alves Berão e Pedro Henrique Félix dos Santos

O principal responsável pela documentação do projeto foi Artur Bomtempo. Além de escrever parte do conteúdo deste documento, ele foi responsável por receber e compilar as partes da documentação escritas por Julia Cronenberger, Pedro Félix e Letícia Paulinelli.

Para dividir as tarefas do projeto, o grupo utilizou a metodologia Kanban por meio do GitHub Projects. O quadro de gerenciamento foi estruturado nas colunas "Todo" (a fazer), "In Progress" (em andamento) e "Done" (concluído). A ferramenta facilitou bastante a organização geral do grupo e as estratégias para alcançar o objetivo principal de finalizar o software no tempo estimado.

<p align="center">
  <img src="images/github-projects.png" alt="Quadro Kanban do projeto no GitHub Projects" width="900">
</p>

## 5.3. Controle de Versão

O projeto foi versionado no GitHub e dividido em diversas branches para organizar o código e o processo de desenvolvimento. Havia uma branch para cada desenvolvedor, permitindo que realizassem suas tarefas separadamente e adicionassem recursos à aplicação sem afetar o projeto em produção; a branch `homologacao`, criada para consolidar as funcionalidades desenvolvidas e realizar os testes; e a branch `master`, responsável por armazenar o código do site em produção. A branch `master` só era alterada após a mesclagem dos novos recursos na branch de homologação e a realização dos devidos testes.

Em relação aos commits, cada desenvolvedor incrementava os recursos em sua própria branch e, após a finalização, informava os responsáveis pelos papéis de Scrum Master e Product Owner, que realizavam o merge na branch de homologação e os testes. Esse fluxo era seguido rigorosamente para evitar o risco de quebrar a aplicação em produção.

Para organizar as tarefas no GitHub Projects, foram criadas issues correspondentes a cada tarefa, cada uma com tags de classificação de acordo com o tipo (desenvolvimento, design, documentação, entre outras). Após uma tarefa ser finalizada e testada, o Product Owner era responsável por movê-la para o respectivo status no Kanban.

O diagrama a seguir ilustra, de forma simplificada, o fluxo adotado: as funcionalidades são desenvolvidas em branches próprias e só depois mescladas à branch principal.

<p align="center">
  <img src="diagrams/branching-model.png" alt="Modelo de branches utilizado no projeto" width="700">
</p>
