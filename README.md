# To-Do PWA

Um aplicativo de lista de tarefas (To-Do) simples, moderno e funcional, construído como um Progressive Web App (PWA). A aplicação é totalmente responsiva, funciona offline e segue as melhores práticas de UI/UX.

## ✨ Features

- **Mobile-First e Responsivo:** Design que se adapta perfeitamente a qualquer tamanho de tela, de smartphones a desktops 4K.
- **Progressive Web App (PWA):** Pode ser "instalado" no seu dispositivo e funciona offline graças a um Service Worker.
- **Agrupamento por Data:** As tarefas são automaticamente agrupadas por dia.
- **Regras de Negócio Claras:**
  - Adicione tarefas para o dia atual ou para o futuro.
  - Marque tarefas como concluídas ou remova-as.
  - Tarefas de dias anteriores são "congeladas" e não podem ser modificadas.
- **Persistência Local:** As tarefas são salvas no `localStorage` do seu navegador, então elas não desaparecem quando você atualiza a página.
- **Containerizado com Docker:** A aplicação é servida a partir de um container Nginx leve e otimizado.

## 🛠️ Tecnologias Utilizadas

- **Frontend:** HTML5, JavaScript (ES6+)
- **Estilização:** Tailwind CSS
- **Servidor:** Nginx (via Docker)
- **Containerização:** Docker

## 🚀 Getting Started

Siga as instruções abaixo para executar a aplicação em seu ambiente local.

### Pré-requisitos

- [Git](https://git-scm.com/)
- [Docker](https://www.docker.com/get-started)

### Instruções

1. **Clone o repositório:**
   ```bash
   git clone <URL_DO_REPOSITORIO_AQUI>
   cd todo_gemini
   ```

2. **Construa a imagem Docker:**
   O comando a seguir irá construir a imagem Docker a partir do `Dockerfile`. A imagem é nomeada como `edsonluiz/todo-pwa:1.0.0`.
   ```bash
   docker build -t edsonluiz/todo-pwa:1.0.0 .
   ```

3. **Execute o container:**
   Após a construção da imagem, execute o container para iniciar a aplicação. Ele estará acessível em `http://localhost:8080`.
   ```bash
   docker run -d -p 8080:80 --name todo-app edsonluiz/todo-pwa:1.0.0
   ```

4. **Acesse a aplicação:**
   Abra seu navegador e acesse [http://localhost:8080](http://localhost:8080).

## 🐳 Docker Hub

A imagem Docker desta aplicação está publicamente disponível no Docker Hub.

- **Repositório:** `edsonluiz/todo-pwa`
- **Tag:** `1.0.0`

Você pode baixar a imagem diretamente com o comando:
```bash
docker pull edsonluiz/todo-pwa:1.0.0
```
