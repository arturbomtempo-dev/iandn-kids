<a name="solution"></a>

# 6. Solução

Este capítulo apresenta os detalhes da solução desenvolvida: o vídeo de apresentação, as funcionalidades, as estruturas de dados e os módulos e APIs utilizados.

## 6.1. Vídeo do Projeto

O vídeo a seguir apresenta o problema tratado pela equipe e a proposta de solução.

[![Vídeo de apresentação da I&N KIDS](https://img.youtube.com/vi/yJhFq_B2A1A/hqdefault.jpg)](https://www.youtube.com/watch?v=yJhFq_B2A1A)

## 6.2. Funcionalidades

### Funcionalidade 1: Cadastro de usuário

Permite o cadastro, a alteração, a exclusão e o login de usuários no sistema.

**Estrutura de dados:** [Usuários](#631-usuários)

**Instruções de acesso:**

1. Abra o site e vá para a tela de cadastro.
2. Forneça as principais informações do usuário a ser cadastrado.
3. Em seguida, clique no botão "Cadastrar".

<p align="center">
  <img src="images/screenshots/sign-up.png" alt="Tela de cadastro" width="800">
</p>

<p align="center">
  <img src="images/screenshots/login.png" alt="Tela de login" width="800">
</p>

### Funcionalidade 2: Cadastro de postagens

Permite o cadastro, a alteração, a exclusão e a listagem das postagens no sistema.

**Estrutura de dados:** [Postagens](#632-postagens)

**Instruções de acesso:**

1. Abra o site e vá para a tela de login.
2. Forneça o e-mail e a senha para efetuar o login.
3. Em seguida, clique em "Criar postagem" no cabeçalho do site.
4. Por fim, preencha o formulário com as principais informações da postagem e clique no botão para criar.

<p align="center">
  <img src="images/screenshots/posts.png" alt="Tela de postagens" width="800">
</p>

### Funcionalidade 3: Cadastro de tarefas

Permite o cadastro, a alteração, a exclusão e a listagem das tarefas no cronograma semanal da família.

**Estrutura de dados:** [Tarefas](#633-tarefas)

**Instruções de acesso:**

1. Abra o site e vá para a tela de login.
2. Forneça o e-mail e a senha para efetuar o login.
3. Em seguida, clique em "Rotina" no cabeçalho do site.
4. Clique no botão "+" presente na parte inferior do cronograma para criar uma tarefa.
5. Por fim, preencha o formulário com as principais informações da tarefa e clique no botão para criar.

<p align="center">
  <img src="images/screenshots/routine.png" alt="Tela de rotina" width="800">
</p>

### Funcionalidade 4: Envio de mensagem de contato

Permite o envio de mensagens de contato para a equipe da I&N KIDS.

**Estrutura de dados:** [Contato](#634-contato)

**Instruções de acesso:**

1. Abra o site e vá para a tela de contato.
2. Preencha o formulário com as informações para receber o retorno e com o conteúdo da mensagem.
3. Por fim, clique no botão para enviar a mensagem.

<p align="center">
  <img src="images/screenshots/contact.png" alt="Tela de contato" width="800">
</p>

## 6.3. Estruturas de Dados

As estruturas a seguir são armazenadas no MongoDB. Os exemplos usam dados fictícios.

### 6.3.1. Usuários

Cadastro dos usuários do sistema, utilizado para o login e para o perfil. A senha é armazenada como hash SHA-256.

```json
{
    "_id": "65948b163021e9f72a0893f5",
    "name": "Maria Souza",
    "phone": "(31) 99999-9999",
    "email": "maria.souza@example.com",
    "password": "a2ca37fe6fdc490b8f7ce841e1701a169d2b1697c6b5b5c63f94abb8f9b6d6dd"
}
```

### 6.3.2. Postagens

Cadastro das postagens exibidas no sistema.

```json
{
    "_id": "65948cab3021e9f72a0893f9",
    "title": "Piquenique no parque",
    "author": "Maria Souza",
    "content": "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    "imageLink": "https://example.com/images/piquenique.jpg",
    "userId": "65948b163021e9f72a0893f5"
}
```

### 6.3.3. Tarefas

Cadastro das tarefas criadas na rotina da família.

```json
{
    "_id": "65963511259192c711436fb6",
    "title": "Andar de bicicleta",
    "weekDay": "Segunda-feira",
    "time": "16:00",
    "userId": "65948b163021e9f72a0893f5"
}
```

### 6.3.4. Contato

Informações salvas quando um usuário entra em contato, para que a equipe possa retornar.

```json
{
    "_id": "6598683de92b80bee37b88b2",
    "username": "Maria Souza",
    "email": "maria.souza@example.com",
    "message": "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
}
```

## 6.4. Módulos e APIs

**Front end:**

- **Estilização:** [Bootstrap 5](https://getbootstrap.com/)
- **Fontes:** [Google Fonts](https://fonts.google.com/)
- **Ícones:** [Font Awesome](https://fontawesome.com/icons)
- **Alertas personalizados:** [SweetAlert2](https://sweetalert2.github.io/)
- **Envio de e-mail:** [EmailJS](https://www.emailjs.com/)
- **Criptografia de senha:** [CryptoJS](https://cryptojs.gitbook.io/docs)
- **Chatbot:** [Blip](https://www.blip.ai/)

**Back end:**

- **Servidor e rotas:** [Node.js](https://nodejs.org/) com [Express](https://expressjs.com/) e [TypeScript](https://www.typescriptlang.org/)
- **Banco de dados:** [MongoDB](https://www.mongodb.com/) com [Mongoose](https://mongoosejs.com/)
- **Validação de dados:** [Zod](https://zod.dev/)

**Imagens:**

- [Unsplash](https://unsplash.com/)
- [iStock](https://www.istockphoto.com/br)
- [Canva](https://www.canva.com/pt_br/recursos/banco-imagens/)

**Inteligência artificial:**

- [Gemini](https://gemini.google.com/app)
