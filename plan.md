# Plano de Desenvolvimento - To-Do App

Este arquivo rastreia o progresso do desenvolvimento do aplicativo To-Do.

## Fase 1: Configuração Inicial do Projeto
- [x] **Inicializar o repositório Git:** Criar o repositório local.
- [x] **Estrutura de arquivos:** Criar a estrutura básica de pastas e arquivos (`index.html`, `src/app.js`, `src/styles.css`, `Dockerfile`, `README.md`).
- [x] **Configurar Tailwind CSS:** Inicializar o `npm`, instalar o Tailwind CSS e configurar o arquivo `tailwind.config.js`.

## Fase 2: Interface do Usuário (UI) e Experiência do Usuário (UX)
- [ ] **Design da UI (HTML):** Desenvolver a estrutura HTML estática da aplicação, focando em um design "mobile-first".
- [ ] **Componentes Visuais:** Criar os elementos da interface (campo de entrada, botões, lista de tarefas).
- [ ] **Responsividade:** Adicionar as classes de utilitário do Tailwind para garantir a adaptação a telas maiores.

## Fase 3: Implementação da Lógica de Negócio (JavaScript)
- [ ] **Manipulação de Dados:** Usar `localStorage` para persistir as tarefas.
- [ ] **Adicionar Tarefa:** Implementar a função para adicionar uma nova tarefa.
- [ ] **Marcar como Concluída:** Implementar a função para marcar/desmarcar uma tarefa.
- [ ] **Remover Tarefa:** Implementar a função para remover uma tarefa.
- [ ] **Agrupamento por Dia:** Garantir que a exibição das tarefas seja agrupada por data.

## Fase 4: Funcionalidades de Progressive Web App (PWA)
- [ ] **Manifesto:** Criar o arquivo `manifest.json`.
- [ ] **Service Worker:** Criar e registrar um Service Worker (`sw.js`) para funcionamento offline.

## Fase 5: Dockerização da Aplicação
- [ ] **Escrever o Dockerfile:** Criar um `Dockerfile` multi-stage otimizado.
- [ ] **Criar `.dockerignore`:** Adicionar um arquivo `.dockerignore` para otimizar o build da imagem.

## Fase 6: Documentação e Versionamento
- [ ] **Atualizar README:** Detalhar o `README.md` com a descrição e instruções de uso.
- [ ] **Publicação no Docker Hub:** Versionar e enviar a imagem para o Docker Hub (`edsonluiz/todo-pwa`).
