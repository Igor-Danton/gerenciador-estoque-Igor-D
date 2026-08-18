# Sistema de Controle de Estoque

Projeto Integrador — Curso Técnico em Desenvolvimento de Sistemas.

Sistema web de controle de estoque com três camadas:

- **Banco de dados (MySQL):** usuários, categorias, produtos e movimentações (normalizado até a 3FN).
- **Back-end (Node.js + Express):** API REST em camadas (model → service → controller → route), autenticação com JWT e senhas com hash (bcrypt).
- **Front-end (HTML/CSS/JS puro):** tela de login, dashboard e cadastros (CRUD) que consomem a API.

## Estrutura do projeto

```
controle-estoque/
├── database/            # scripts do banco (schema.sql, seed.sql)
├── backend/              # API em Node.js
│   ├── src/
│   │   ├── config/db.js
│   │   ├── models/
│   │   ├── services/
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── middlewares/
│   │   ├── app.js
│   │   └── server.js
│   ├── requests.http
│   └── testar-conexao.js
└── frontend/              # telas (login, dashboard, CRUDs)
    ├── index.html
    ├── app.html
    ├── css/style.css
    └── js/ (config.js, api.js, login.js, app.js)
```

## Como rodar o projeto

### 1. Banco de dados
Abra o MySQL Workbench, conecte no servidor local e execute, nesta ordem:
1. `database/schema.sql` — cria o banco `controle_estoque` e as tabelas.
2. `database/seed.sql` — insere dados de exemplo de uma loja gamer (consoles, placas de vídeo, periféricos e jogos), com usuário `admin@estoque.com` / senha `123456`.

### 2. Back-end
```bash
cd backend
cp .env.example .env   # depois edite o .env com a senha do seu MySQL
npm install
npm start
```
A API sobe em `http://localhost:3000`. Se der erro de conexão com o banco, rode `node testar-conexao.js` para diagnosticar.

### 3. Front-end
Abra `frontend/index.html` com a extensão **Live Server** do VS Code (botão direito → "Open with Live Server").

## Funcionalidades

- Cadastro e autenticação de usuários (JWT + bcrypt)
- CRUD completo de categorias
- CRUD completo de produtos
- Registro de movimentações de entrada e saída, com atualização automática do saldo em estoque
- Bloqueio de saída maior que o estoque disponível
- Dashboard com indicadores (total de produtos, categorias, itens em estoque, valor total e alertas de estoque baixo)
- Validações e tratamento de erros centralizado na API

## Tecnologias

Node.js · Express · MySQL (mysql2) · JWT (jsonwebtoken) · bcryptjs · cors · dotenv · HTML/CSS/JavaScript

## Segurança

- Senhas nunca são armazenadas em texto puro (hash com bcrypt).
- Credenciais do banco e chave JWT ficam em `.env` (fora do controle de versão — veja `.env.example`).
- Todas as rotas de categorias, produtos e movimentações exigem token JWT válido.
