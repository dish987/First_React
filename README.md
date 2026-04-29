# 🚀 Meu Primeiro Teste Full Stack: React + Node.js

Este projeto marca o início com o **React**. O objetivo foi ir além do básico e entender como uma aplicação moderna consome dados de um servidor próprio, aplicando conceitos de **BFF (Backend For Frontend)** e **Data Transformation**.

## 🎯 Objetivo do Projeto
Aprender na prática como o React gerencia estados e efeitos colaterais, enquanto o Node.js atua como um intermediário inteligente para tratar dados de APIs externas.

## 🛠️ Tecnologias Utilizadas
* **Frontend:** React (Hooks: `useState`, `useEffect`), HTML5, CSS3 (Grid e Flexbox).
* **Backend:** Node.js, Express.js, CORS.
* **API de Dados:** [JSONPlaceholder](https://jsonplaceholder.typicode.com/) (API externa de testes).

## 💡 O que eu aprendi neste teste?

### 1. Reatividade com React Hooks
* **`useState`**: Utilizado para gerenciar qual recurso exibir (Posts, Comments ou To-dos) e armazenar a lista de dados.
* **`useEffect`**: Usei para disparar a busca de dados sempre que o usuário troca de categoria, mantendo a interface sincronizada.

### 2. Arquitetura BFF (Backend For Frontend)
Em vez de conectar o React direto na API externa, criei um servidor Node.js intermediário. Isso permitiu:
* **Mapeamento de Dados:** Renomear propriedades da API original (ex: `title` vira `titulo`) para deixar o frontend mais intuitivo.
* **Segurança e Controle:** Entender que o backend pode filtrar informações desnecessárias antes de enviá-las ao navegador.

### 3. Comunicação e CORS
Aprendi a configurar o middleware `cors` no Express para permitir que o frontend (rodando em uma porta) consiga conversar com o backend (rodando em outra) sem bloqueios de segurança do navegador.

## 🚀 Como rodar o projeto localmente

1.  **Clone o repositório:**
    ```bash
    git clone https://github.com/dish987/First_React
    ```

2.  **Inicie o Backend:**
    * Navegue até a pasta do servidor.
    * Instale as dependências: `npm install`.
    * Rode o servidor: `node --watch server.js`.
    * O servidor estará ativo em: `http://localhost:3000`.

3.  **Inicie o Frontend:**
    * Abra o arquivo `index.html` no seu navegador (recomendo usar a extensão *Live Server* do VS Code).

## 📈 Próximos Passos
Como este é meu primeiro teste, pretendo evoluir para:
* [ ] Adicionar estados de *Loading* e tratamento visual de erros.
* [ ] Implementar rotas reais com `react-router-dom`.
* [ ] Fazer o deploy completo em plataformas como Render e Vercel.
