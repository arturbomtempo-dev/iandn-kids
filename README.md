# I&N Kids

**I&N Kids** is a web platform that helps parents and caregivers **reduce the time children spend in front of screens**. It gathers tips and playful activities shared by parents and early childhood professionals, and gives each family a weekly routine planner to make room for outdoor play and quality time together, away from phones and tablets.

The project was developed in **2024/1** as the **Interdisciplinary Work I** of the **Computer Science program at PUC Minas**, the first interdisciplinary project of the course. Its main goal was to learn the **fundamentals of web front-end development** with HTML, CSS and JavaScript. The course scope was front-end only: the **REST API** (Node.js, Express, TypeScript and MongoDB) that stores the data was built by the author as an extra, beyond what the course required.

---

## 🚧 Project Status

![Status](https://img.shields.io/badge/Status-Complete-2ea44f?style=for-the-badge)
![Course](https://img.shields.io/badge/PUC_Minas-Interdisciplinary_Work_I-007ec6?style=for-the-badge)
[![License](https://img.shields.io/badge/Code-MIT-007ec6?style=for-the-badge&logo=opensourceinitiative&logoColor=white)](./LICENSE.md)
[![Docs license](https://img.shields.io/badge/Docs-CC_BY_4.0-007ec6?style=for-the-badge&logo=creativecommons&logoColor=white)](./docs/LICENSE.md)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES2020-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-20-5FA04E?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-4.19-000000?style=for-the-badge&logo=express&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.4-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose_8-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Zod](https://img.shields.io/badge/Zod-3.23-3E67B1?style=for-the-badge&logo=zod&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

---

## 📚 Table of Contents

- [Project Status](#-project-status)
- [Table of Contents](#-table-of-contents)
- [Useful Links](#-useful-links)
- [About the Project](#-about-the-project)
- [Key Features](#-key-features)
- [Tech Stack](#-tech-stack)
- [Architecture](#-architecture)
    - [Diagrams](#diagrams)
- [Getting Started](#-getting-started)
    - [Prerequisites](#prerequisites)
    - [Environment Variables](#-environment-variables)
    - [Database](#-database)
    - [Running the Application](#-running-the-application)
- [Deployment](#-deployment)
- [Project Structure](#-project-structure)
- [Demo](#-demo)
- [Code Quality](#-code-quality)
- [Documentation and References](#-documentation-and-references)
- [Authors](#-authors)
    - [Author](#author)
    - [Collaborators](#collaborators)
- [Contributing](#-contributing)
- [Acknowledgements](#-acknowledgements)
- [License](#-license)

---

## 🔗 Useful Links

- **Presentation video:** [Watch on YouTube](https://www.youtube.com/watch?v=yJhFq_B2A1A), with the problem the team tackled and the proposed solution.
- **Project documentation:** [documentation directory](./docs/README.md), with the problem, the Design Thinking process, the requirements, the interface design, the methodology and the solution.
- **Interactive prototype:** [Figma prototype](https://www.figma.com/proto/Guq0tgZuSuHLZxZ9ACfE05/I%26N-Kids?node-id=1262-1052&t=W9xAbecl2j5p8EZY-0&scaling=min-zoom&content-scaling=fixed&page-id=1262%3A150&starting-point-node-id=1262%3A1052&show-proto-sidebar=1) and [wireframes](https://www.figma.com/file/VYJuUgPqb4IjK8J1MbaY9Y/I%26N-Kids---Wireframe?type=design&node-id=0%3A1&mode=design&t=gQdlTpqRGvfZo1w2-1).
- **Contributing:** [contribution guide](./CONTRIBUTING.md), with the branching model, commit rules and review process.
- **Citation:** [`CITATION.cff`](./CITATION.cff), with the metadata to cite this software.

---

## 📝 About the Project

The growing use of phones, tablets and online games has made children more sedentary and dependent on screens, which can harm their physical, emotional and social development. At the same time, parents want to offer healthier experiences to their children, but rarely find reliable and centralized guidance on how to balance screen time, which activities to propose and how to fit them into a busy family routine.

**I&N Kids** brings that guidance into a single place:

- **Why it exists:** to help families replace part of the screen time with playful activities and quality moments together.
- **The problem it solves:** the lack of a central, trustworthy source of tips and of a simple tool to organize the children's routine.
- **Context:** it was the first interdisciplinary project of the Computer Science program at PUC Minas (2024/1), built by a team of six students with a focus on the fundamentals of front-end development, and it is now maintained as a portfolio project.
- **Who it is for:** parents and caregivers concerned about screen time, busy families, multigenerational families and early childhood professionals who want to share their knowledge.

The requirements came from interviews, personas and the Design Thinking process described in the [documentation](./docs/README.md) (in Portuguese).

---

## ✨ Key Features

- **User accounts:** sign-up, login, profile editing and account deletion, with input masks for name and phone number and passwords hashed with SHA-256.
- **Password reset:** a new random password is generated and sent to the registered email.
- **Tips and activities:** a public list of posts with search, a details page for each post and an area where each user creates, edits and deletes their own posts.
- **Weekly routine:** a table that organizes the family tasks by weekday and time, with search, task creation and task removal.
- **Contact:** a form to send messages to the team, with a confirmation email to the sender.
- **Email notifications:** welcome, profile update, account removal, password reset, new post and contact confirmation emails, sent through EmailJS.
- **Chatbot:** a Blip assistant available on the pages to help with questions about children's education.
- **Access control:** private pages redirect visitors to the login page, and logged users are taken straight to their profile.

---

## 🧰 Tech Stack

### 💻 Front-end ([`client`](./client))

- **HTML5**, **CSS3** and **JavaScript** (no build step, served as static files)
- **[Bootstrap 5.3](https://getbootstrap.com/)**: base styles and layout utilities
- **[SweetAlert2](https://sweetalert2.github.io/)**: confirmation and access dialogs
- **[EmailJS](https://www.emailjs.com/)**: transactional emails sent from the browser
- **[CryptoJS](https://cryptojs.gitbook.io/docs)**: SHA-256 password hashing
- **[Blip](https://www.blip.ai/)**: chatbot widget
- **[Font Awesome 6](https://fontawesome.com/)** and **[Google Fonts](https://fonts.google.com/)**: icons and typography

### 🖥️ Back-end ([`server`](./server))

- **Node.js 20** + **[Express 4](https://expressjs.com/)** with **TypeScript**
- **[MongoDB](https://www.mongodb.com/)** + **[Mongoose 8](https://mongoosejs.com/)**: persistence and schemas
- **[Zod](https://zod.dev/)**: request body validation
- **cors** and **dotenv**: CORS configuration and environment variables
- **tsx**: development server with hot reload

### 🔌 Infrastructure and DevOps

- **Vercel**: hosting of the static front-end and of the API (through `@vercel/node`)
- **MongoDB Atlas**: managed database used in production
- **GitHub Projects**: Kanban board used to manage the team tasks
- **Figma**, **Canva** and **Miro**: wireframes, prototypes, visual identity and the Design Thinking process

---

## 🧱 Architecture

I&N Kids is organized as a **monorepo** with two independent projects, `client/` (static front-end) and `server/` (Express API), which communicate exclusively over HTTP/JSON.

### Back-end: layered architecture

Each request goes through the same layers, with one file per resource (`user`, `post`, `task` and `contact`) in each of them:

- **`routes/`**: the endpoints of each resource, protected by the API token and with the body and ID validations.
- **`controllers/`**: read the request and send the response, keeping the JSON format the front-end expects.
- **`services/`**: business rules, such as returning `404` when a record does not exist.
- **`repositories/`**: data access through Mongoose.
- **`models/`** and **`validators/`**: the Mongoose schemas and the Zod schemas of each resource.
- **`middlewares/`**: token authentication, validation and the central error handler.
- **`config/`** and **`errors/`**: environment variables, the database connection and the HTTP error class.

| Method | Route                                     | Description                    |
| ------ | ----------------------------------------- | ------------------------------ |
| GET    | `/`                                       | API information                |
| GET    | `/users`, `/posts`, `/tasks`, `/contacts` | List the records of a resource |
| GET    | `/<resource>/:id`                         | Find a record by ID            |
| POST   | `/<resource>`                             | Create a record                |
| PUT    | `/<resource>/:id`                         | Update a record                |
| DELETE | `/<resource>/:id`                         | Delete a record                |

Every route except `/` requires the `Authorization: Bearer <SECRET_KEY>` header.

**Key architectural decisions:**

- **Consistent error responses:** invalid bodies and IDs return `400`, a missing token returns `401`, missing records return `404`, a duplicated email returns `409`, and every error has the same JSON format.
- **Validation on both sides:** the front-end validates the forms to give immediate feedback, and the API validates the same rules again with Zod.
- **Configuration through environment variables:** the database URL and the API token are read from the environment and never stored in the code of the server.
- **Scope of a first project:** login and email checks happen on the client, and the API token is shared with the front-end. That was enough for the learning goals of the course, but a production system would need server-side authentication, such as JWT.

### Front-end: static pages and shared scripts

The front-end is a set of **static pages** with no build step:

- **`pages/`**: the pages of each area (`user`, `posts`, `routine`, `contact`, `about` and `not-found`), with `index.html` as the public home page.
- **`assets/js/core/`**: the API client (`api-client.js`) and the session helpers (`session.js`).
- **`assets/js/services/`**: one service per API resource, plus the email service.
- **`assets/js/utils/`**: alerts, input masks, validators, password helpers, HTML escaping, the navigation menu and the chatbot.
- **`assets/js/<area>/`**: one script per page, with the behavior of that page only.
- **`assets/css/`**: the global stylesheet (`style.css`) and one stylesheet per page, following the same areas as the scripts.

### Diagrams

The main diagrams are available below and described in the [documentation directory](./docs/README.md).

|                                  User flow                                   |                                     Branching model                                      |
| :--------------------------------------------------------------------------: | :--------------------------------------------------------------------------------------: |
| <img src="docs/diagrams/user-flow.png" alt="I&N Kids user flow" width="400"> | <img src="docs/diagrams/branching-model.png" alt="I&N Kids branching model" width="400"> |

---

## 🔧 Getting Started

### Prerequisites

- **Node.js 20** (or later) and **npm**: for the API
- **MongoDB**: a local instance, a Docker container or a free **MongoDB Atlas** cluster
- **Git**
- **Visual Studio Code** with the **Live Server** extension, or any static server

### 🔑 Environment Variables

Copy `server/.env.example` to `server/.env` and fill in the values:

| Variable       | Default | Description                                                                      |
| -------------- | ------- | -------------------------------------------------------------------------------- |
| `DATABASE_URL` | none    | MongoDB connection string (required)                                             |
| `SECRET_KEY`   | none    | Token expected in the `Authorization: Bearer` header of every request (required) |
| `PORT`         | `3000`  | Port of the local server                                                         |

The front-end has no environment variables: the API address and token are set in `API_BASE_URL` and `API_TOKEN`, in [`client/assets/js/core/api-client.js`](./client/assets/js/core/api-client.js). To use a local API, set `API_BASE_URL` to `http://localhost:3000` and `API_TOKEN` to the same value as `SECRET_KEY`.

### 💾 Database

Any MongoDB instance works. To start one locally with Docker:

```bash
docker run -d --name iandn-kids-mongo -p 27017:27017 mongo:7
```

Then set `DATABASE_URL=mongodb://localhost:27017/iandn-kids`. The collections are created automatically by Mongoose on the first write.

### ⚡ Running the Application

**Terminal 1: back-end (Express)**

```bash
cd server
npm install
npm run dev
```

The API is available at [http://localhost:3000](http://localhost:3000). To run the compiled version, use `npm run build` followed by `npm start`.

**Front-end**

Open the `client` folder in Visual Studio Code, right-click `index.html` and choose **Open with Live Server**. The front-end is available at [http://127.0.0.1:5500](http://127.0.0.1:5500).

---

## 🚀 Deployment

Both projects are deployed on **Vercel**:

- **Front-end:** `client/` is published as a static site, and [`client/vercel.json`](./client/vercel.json) sends unknown routes to the 404 page.
- **Back-end:** [`server/vercel.json`](./server/vercel.json) builds `src/server.ts` with `@vercel/node`, which exports the Express app as a serverless function. `DATABASE_URL` and `SECRET_KEY` must be set in the project's environment variables on Vercel.

---

## 📂 Project Structure

```
.
├── CITATION.cff                     # Metadata to cite this software
├── CONTRIBUTING.md                  # Contribution guide (branching, commits, pull requests)
├── LICENSE.md                       # MIT license for the front-end and the rest of the repository
├── .prettierrc                      # Code formatting rules
├── docs/                            # Chapters, diagrams, images and the CC BY 4.0 license
│
├── client/                          # Front-end (HTML, CSS and JavaScript)
│   ├── index.html                   # Public home page
│   ├── vercel.json                  # Static hosting and 404 rewrite
│   ├── pages/
│   │   ├── user/                    # Sign-up, login, profile and password reset
│   │   ├── posts/                   # Posts list, details, creation, editing and management
│   │   ├── routine/                 # Weekly routine, task creation and editing
│   │   ├── contact/                 # Contact form
│   │   ├── about/                   # About the team
│   │   └── not-found/               # Not found page
│   └── assets/
│       ├── css/                     # Global stylesheet and one stylesheet per page
│       ├── images/                  # Logo, illustrations and team photos
│       └── js/
│           ├── core/                # API client and session helpers
│           ├── services/            # One service per API resource and the email service
│           ├── utils/               # Alerts, masks, validators, password and menu helpers
│           └── user/ posts/ routine/ contact/   # One script per page
│
└── server/                          # Back-end (Express and TypeScript)
    ├── .env.example                 # Environment variables template
    ├── LICENSE.md                   # MIT license for the back-end (Artur Bomtempo Colen)
    ├── package.json
    ├── tsconfig.json
    ├── vercel.json                  # Serverless deployment on Vercel
    └── src/
        ├── server.ts                # Entry point (local server and Vercel handler)
        ├── app.ts                   # Express app, middlewares and routes
        ├── config/                  # Environment variables and database connection
        ├── routes/                  # Endpoints of each resource
        ├── controllers/             # Request and response handling
        ├── services/                # Business rules
        ├── repositories/            # Data access (Mongoose)
        ├── models/                  # Mongoose schemas
        ├── validators/              # Zod schemas
        ├── middlewares/             # Token, validation and error handling
        ├── errors/                  # HTTP error class
        └── utils/                   # Async handler
```

---

## 🎥 Demo

The screenshots below were taken with the platform running locally and populated with fictitious data: the families, posts, routine and contacts were created only for this demonstration. The post photos are free to use: most are public domain (CC0) images from [StockSnap](https://stocksnap.io/) and [rawpixel](https://www.rawpixel.com/), and the garden photo is [Child waters tomato plants with orange watering can in garden](https://commons.wikimedia.org/wiki/File:Child_waters_tomato_plants_with_orange_watering_can_in_garden.jpg), by Shixart1985, licensed under [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) on Wikimedia Commons.

### Public Pages

|                                                                                                       Home                                                                                                       |                                                                                                     Posts                                                                                                     |
| :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------: | :-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------: |
|   <img src="https://arturbomtempo-dev.github.io/arturbomtempo-cdn/assets/images/projects/iandn-kids/home.png" alt="I&N Kids home page, with the welcome message and the link to the about page" width="100%"/>   | <img src="https://arturbomtempo-dev.github.io/arturbomtempo-cdn/assets/images/projects/iandn-kids/posts.png" alt="Activities page listing the posts shared by families, with a keyword search" width="100%"/> |
|                                                                                                 **Post Details**                                                                                                 |                                                                                                   **About**                                                                                                   |
| <img src="https://arturbomtempo-dev.github.io/arturbomtempo-cdn/assets/images/projects/iandn-kids/post-details.png" alt="Post details page, with the activity photo, author and full description" width="100%"/> |           <img src="https://arturbomtempo-dev.github.io/arturbomtempo-cdn/assets/images/projects/iandn-kids/about.png" alt="About page, with the project goal and the team members" width="100%"/>            |
|                                                                                                   **Contact**                                                                                                    |                                                                                                 **Not Found**                                                                                                 |
|    <img src="https://arturbomtempo-dev.github.io/arturbomtempo-cdn/assets/images/projects/iandn-kids/contact.png" alt="Contact page, with the project channels and the contact form filled in" width="100%"/>    |          <img src="https://arturbomtempo-dev.github.io/arturbomtempo-cdn/assets/images/projects/iandn-kids/not-found.png" alt="Error 404 page shown for addresses that do not exist" width="100%"/>           |

### User Account

|                                                                                                    Sign Up                                                                                                    |                                                                                                     Login                                                                                                      |
| :-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------: | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------: |
|             <img src="https://arturbomtempo-dev.github.io/arturbomtempo-cdn/assets/images/projects/iandn-kids/sign-up.png" alt="Sign up form with name, phone, email and password" width="100%"/>             |               <img src="https://arturbomtempo-dev.github.io/arturbomtempo-cdn/assets/images/projects/iandn-kids/login.png" alt="Login page, with the link to reset the password" width="100%"/>                |
|                                                                                              **Reset Password**                                                                                               |                                                                                                **Edit Profile**                                                                                                |
| <img src="https://arturbomtempo-dev.github.io/arturbomtempo-cdn/assets/images/projects/iandn-kids/reset-password.png" alt="Password reset page, which sends a new temporary password by email" width="100%"/> | <img src="https://arturbomtempo-dev.github.io/arturbomtempo-cdn/assets/images/projects/iandn-kids/edit-profile.png" alt="Profile page where the user updates their data or deletes the account" width="100%"/> |

### Posts and Routine

|                                                                                                      Create Post                                                                                                       |                                                                                                     Manage Posts                                                                                                      |
| :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------: | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------: |
| <img src="https://arturbomtempo-dev.github.io/arturbomtempo-cdn/assets/images/projects/iandn-kids/create-post.png" alt="Form to publish a new activity, with title, author, image link and description" width="100%"/> |  <img src="https://arturbomtempo-dev.github.io/arturbomtempo-cdn/assets/images/projects/iandn-kids/manage-posts.png" alt="Page listing the posts of the logged in user, with edit and delete actions" width="100%"/>  |
|                                                                                                     **Edit Post**                                                                                                      |                                                                                                    **Create Task**                                                                                                    |
|                          <img src="https://arturbomtempo-dev.github.io/arturbomtempo-cdn/assets/images/projects/iandn-kids/edit-post.png" alt="Form to edit an existing post" width="100%"/>                           |      <img src="https://arturbomtempo-dev.github.io/arturbomtempo-cdn/assets/images/projects/iandn-kids/create-task.png" alt="Form to add a task to the weekly routine, choosing the day and time" width="100%"/>      |
|                                                                                                      **Routine**                                                                                                       |                                                                                                   **Edit Routine**                                                                                                    |
|    <img src="https://arturbomtempo-dev.github.io/arturbomtempo-cdn/assets/images/projects/iandn-kids/routine.png" alt="Weekly routine of the family, organized by day and time, with a task search" width="100%"/>     | <img src="https://arturbomtempo-dev.github.io/arturbomtempo-cdn/assets/images/projects/iandn-kids/edit-routine.png" alt="Routine edit mode, with buttons to delete tasks and add new ones to each day" width="100%"/> |

---

## 🧪 Code Quality

- **Formatting:** the whole repository follows the **Prettier** rules in `.prettierrc` (4 spaces, single quotes, line length 100):
    ```bash
    npx prettier --check client server
    ```
- **Type checking:** the API is written in strict TypeScript and checked with:
    ```bash
    cd server
    npm run typecheck
    ```

---

## 🔗 Documentation and References

- **Front-end:** [MDN Web Docs](https://developer.mozilla.org/), [Bootstrap](https://getbootstrap.com/docs/5.3/), [SweetAlert2](https://sweetalert2.github.io/) and [EmailJS](https://www.emailjs.com/docs/)
- **Back-end:** [Express](https://expressjs.com/), [Mongoose](https://mongoosejs.com/docs/) and [Zod](https://zod.dev/)
- **Deployment:** [Vercel](https://vercel.com/docs)
- **Project documentation:** the [documentation directory](./docs/README.md), with the bibliographic references used to define the problem
- **Style guide:** [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) and the [contribution guide](./CONTRIBUTING.md)

---

## 👥 Authors

### Author

| 👤 Name              | 🖼️ Photo                                                                                                                         | :octocat: GitHub                                                                                                                                                                               | 💼 LinkedIn                                                                                                                                                                                               | 📤 Gmail                                                                                                                                                                             |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Artur Bomtempo Colen | <div align="center"><img src="https://avatars.githubusercontent.com/u/96635074?v=4" width="70" alt="Artur Bomtempo Colen"></div> | <div align="center"><a href="https://github.com/arturbomtempo-dev"><img src="https://arturbomtempo-dev.github.io/arturbomtempo-cdn/assets/icons/github.png" width="50" alt="GitHub"></a></div> | <div align="center"><a href="https://www.linkedin.com/in/artur-bomtempo/"><img src="https://arturbomtempo-dev.github.io/arturbomtempo-cdn/assets/icons/linkedin.png" width="50" alt="LinkedIn"></a></div> | <div align="center"><a href="mailto:arturbcolen@gmail.com"><img src="https://arturbomtempo-dev.github.io/arturbomtempo-cdn/assets/icons/gmail.png" width="60" alt="Gmail"></a></div> |

### Collaborators

I&N Kids was built as a team project. These are the students who developed the front-end and the documentation together with the author. The back-end was developed by the author alone.

| 👤 Name                         | 🖼️ Photo                                                                                                                                     | :octocat: GitHub                                                                                                                                                                               |
| ------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Davi Gonçalves Ayres Lanna      | <div align="center"><img src="https://avatars.githubusercontent.com/u/165810733?v=4" width="70" alt="Davi Gonçalves Ayres Lanna"></div>      | <div align="center"><a href="https://github.com/DaviLanna"><img src="https://arturbomtempo-dev.github.io/arturbomtempo-cdn/assets/icons/github.png" width="50" alt="GitHub"></a></div>         |
| Julia Rodrigues Cronenberger    | <div align="center"><img src="https://avatars.githubusercontent.com/u/163441139?v=4" width="70" alt="Julia Rodrigues Cronenberger"></div>    | <div align="center"><a href="https://github.com/juliacronenberger"><img src="https://arturbomtempo-dev.github.io/arturbomtempo-cdn/assets/icons/github.png" width="50" alt="GitHub"></a></div> |
| Leticia Paulinelli Costa Marini | <div align="center"><img src="https://avatars.githubusercontent.com/u/164350509?v=4" width="70" alt="Leticia Paulinelli Costa Marini"></div> | <div align="center"><a href="https://github.com/leticiapaulinelli"><img src="https://arturbomtempo-dev.github.io/arturbomtempo-cdn/assets/icons/github.png" width="50" alt="GitHub"></a></div> |
| Lucas Alves Berão               | <div align="center"><img src="https://avatars.githubusercontent.com/u/164085533?v=4" width="70" alt="Lucas Alves Berão"></div>               | <div align="center"><a href="https://github.com/LucasBerao"><img src="https://arturbomtempo-dev.github.io/arturbomtempo-cdn/assets/icons/github.png" width="50" alt="GitHub"></a></div>        |
| Pedro Henrique Félix dos Santos | <div align="center"><img src="https://avatars.githubusercontent.com/u/108374688?v=4" width="70" alt="Pedro Henrique Félix dos Santos"></div> | <div align="center"><a href="https://github.com/Pedro-HFelix"><img src="https://arturbomtempo-dev.github.io/arturbomtempo-cdn/assets/icons/github.png" width="50" alt="GitHub"></a></div>      |

---

## 🤝 Contributing

Contributions are welcome. The short version:

1. Fork the project.
2. Create a branch for your change (`git checkout -b feat/my-feature`).
3. Commit your changes using [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) (`git commit -m 'feat: add my feature'`).
4. Push the branch (`git push origin feat/my-feature`).
5. Open a **Pull Request**.

Before opening it, run `npx prettier --check client server` in the repository root and `npm run typecheck` in `server`. Branch naming, commit rules and the review process are described in [`CONTRIBUTING.md`](./CONTRIBUTING.md).

---

## 🙏 Acknowledgements

I&N Kids started as the first interdisciplinary project of the Computer Science course at PUC Minas, designed to help families balance screen time with playful activities. This repository would not exist without the people involved:

- **The team:** the [collaborators](#collaborators) who researched, designed, built and documented the project together with the author.
- **Professors Gustavo Henrique Borges Martins and Wesley Dias Maciel:** for guiding the project throughout the course.
- [**Computer Science at PUC Minas**](https://www.pucminas.br/): for the academic structure and the interdisciplinary project format.
- **Interviewees:** the parents and caregivers who shared their routines and helped shape the requirements.
- **Open source communities:** the maintainers of Bootstrap, Express, Mongoose, Zod and the many libraries that make a project like this possible.

---

## 📄 License

The source code is distributed under the **MIT License**, with two copyright notices:

- **Front-end and the rest of the repository:** [`LICENSE.md`](./LICENSE.md), held by the whole team that built the project.
- **Back-end:** [`server/LICENSE.md`](./server/LICENSE.md), held exclusively by **Artur Bomtempo Colen**, who developed the API alone.

The documentation, diagrams and images in [`docs`](./docs) are licensed under **[CC BY 4.0](./docs/LICENSE.md)**.
