# PR Title
Refatoracao de tratamento de erros, validacao de IDs e consistencia de persistencia no backend + correcao de consumo de API no frontend

## Resumo Geral da Revisao
Este PR aplica melhorias reais de engenharia no projeto com foco em manutencao, testabilidade e comportamento previsivel da API.

As alteracoes atacam problemas arquiteturais recorrentes:
- propagacao inconsistente de erros na camada de servico
- validacao duplicada de parametros de rota nos controllers
- contratos ambiguos em operacoes de update/delete nos repositories
- acoplamento do frontend a mensagens literais de erro da API
- bug funcional na leitura de tarefa por ID no frontend

## Principais Melhorias Realizadas
1. Padronizacao de erros HTTP no backend
- Criada a classe HttpError para transportar status HTTP e mensagem de dominio.
- Refatorado o middleware de resposta para mapear HttpError corretamente.

2. Centralizacao de validacao de parametros de rota
- Criado utilitario reutilizavel para validar parametro obrigatorio e formato ObjectId.
- Controllers de usuarios, postagens, tarefas e contatos passaram a usar o mesmo fluxo.

3. Correcoes na camada de servico
- Removido swallow de excecoes (blocos catch que apenas faziam console.error sem relancar).
- Adicionada estrategia unica de propagacao com rethrowServiceError.
- Erros de recurso inexistente agora retornam 404 de forma explicita.

4. Ajuste de contrato na camada de repositorio
- update agora usa findByIdAndUpdate com new: true e runValidators: true.
- delete agora usa findByIdAndDelete.
- Isso garante retorno consistente para detectar corretamente casos de "nao encontrado".

5. Ordem correta do middleware de erro no Express
- errorMiddleware movido para depois das rotas e do fallback 404.
- errorMiddleware deixou de descartar erro com next() e passou a propagar com next(err).

6. Melhorias no frontend
- Removida dependencia de string literal de erro em findPostById.
- Corrigido bug em findTaskById que lia data.Post em vez de data.Task.
- Fluxos de erro agora devolvem null ao callback de forma consistente.

## Pontos Positivos do Projeto
- Boa separacao em camadas (routes/controllers/services/repositories).
- Uso de validacoes com zod nas entidades de entrada.
- Estrutura modular clara no frontend por dominio funcional.
- Projeto com nomenclatura de pastas consistente e facil navegacao.

## Code Smells Identificados
- Duplicacao de logica de validacao de ID nos controllers.
- Tratamento de excecao inconsistente entre servicos.
- Repositorios com opcoes de update/delete que dificultavam leitura de resultado semantico.
- Frontend dependente de mensagem textual exata da API (acoplamento fragil).
- Erro semantico de chave de payload em tarefas (Task vs Post).

## Melhorias Arquiteturais Sugeridas (Proximos PRs)
1. Criar contrato de resposta padrao da API
- Exemplo: { data, error, meta }.
- Reduz condicoes ad-hoc no frontend e facilita observabilidade.

2. Introduzir uma camada de "HTTP client" no frontend
- Centralizar fetch, token, parse de erro e retry.
- Elimina duplicacao entre conexao-usuarios, conexao-postagens e conexao-tarefas.

3. Separar validacao de entrada parcial para update
- Hoje update reutiliza validacao de create em varios endpoints.
- Criar schemas especificos de PATCH/PUT melhora flexibilidade e SRP.

4. Adicionar testes automatizados de servico e integracao
- Testar cenario 404, 400 (ObjectId invalido), 500 e sucesso por endpoint.
- Validar contrato de retorno apos update/delete.

## Padroes de Projeto Sugeridos
1. Strategy para mapeamento de erros
- Diferentes estrategias de mapeamento por tipo de erro (validacao, dominio, infraestrutura).

2. Factory para respostas HTTP
- Padroniza sucesso/erro e evita repeticao de estrutura JSON.

3. Adapter para camada de consumo HTTP no frontend
- Desacopla a interface de dominio da implementacao de fetch.

4. Template Method para operacoes CRUD no service
- Fluxo comum (validar -> executar repositorio -> mapear erro -> retornar) pode ser reutilizado.

## Conclusao Geral
Este PR melhora a robustez do sistema sem alterar a regra de negocio principal. As mudancas reduzem acoplamento, aumentam coesao das camadas e tornam o comportamento de erro previsivel, o que facilita manutencao, observabilidade e evolucao arquitetural do projeto.