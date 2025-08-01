crie um app web de todo seguindo as seguintes requirements:

Regras Gerais.
- Usar somente HTML, tailwind para estilos e JS.
- Deve ser um PWA.
- Deve seguir boas práticas de Ui e UX.
- Deve ser mobile first, mas responsivo para desktops de até 4k de resolução.
- deve rodar em um container ddocker.
- A imagem docker gerada deve ser enviada para o dockerhub e seguir boas práticas de versionamento.
- Deve ser criado um repositório no github para o projeto.
- Para cada tarefa criar um commit usando conventional commit, commits atomicos.
- Para cada commit atualizar o README.
- O README deve conter detalhes técnicos sobre o projeto, instruções de uso como um guia para que qualquer usuário possa executar este projeto em seu ambiente local

Regras de negocio.
- As tarefas do todo são agrupadas por dia.
- Deve ser possível adicionar, remover e marcar uma tarefa do todo como concluída.
- Tarefas do dia anterior não podem ser removidas, marcadas como concluídas.
- Uma tarefa pode ser criada para o dia atual, para o próximo dia, mas nunca para um dia no passado.