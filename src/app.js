document.addEventListener('DOMContentLoaded', () => {
    const taskForm = document.getElementById('new-task-form');
    const taskInput = document.getElementById('new-task-input');
    const taskList = document.getElementById('task-list');

    const getTasks = () => {
        const tasks = localStorage.getItem('tasks');
        return tasks ? JSON.parse(tasks) : [];
    };

    const saveTasks = (tasks) => {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    };

    const getTodayString = () => {
        const today = new Date();
        return today.toISOString().split('T')[0]; // YYYY-MM-DD
    };

    const renderTasks = () => {
        const tasks = getTasks();
        taskList.innerHTML = '';
        const today = getTodayString();

        const groupedTasks = tasks.reduce((acc, task) => {
            const date = task.date;
            if (!acc[date]) {
                acc[date] = [];
            }
            acc[date].push(task);
            return acc;
        }, {});

        const sortedDates = Object.keys(groupedTasks).sort((a, b) => new Date(b) - new Date(a));

        if (sortedDates.length === 0) {
            taskList.innerHTML = `<p class="text-center text-gray-500 dark:text-gray-400">Nenhuma tarefa ainda. Adicione uma acima!</p>`;
            return;
        }

        sortedDates.forEach(date => {
            const isPastDate = date < today;
            const tasksForDate = groupedTasks[date];

            let dateLabel = 'Hoje';
            if (date !== today) {
                const dateObj = new Date(date + 'T00:00:00');
                dateLabel = new Intl.DateTimeFormat('pt-BR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }).format(dateObj);
            }

            const dayContainer = document.createElement('div');
            dayContainer.innerHTML = `
                <h2 class="text-xl font-semibold mb-3 text-gray-700 dark:text-gray-300">${dateLabel}</h2>
                <div class="space-y-3"></div>
            `;

            const tasksContainer = dayContainer.querySelector('.space-y-3');

            tasksForDate.forEach(task => {
                const taskElement = document.createElement('div');
                taskElement.dataset.id = task.id;
                taskElement.className = `bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md flex items-center justify-between transition-opacity ${task.completed ? 'opacity-50' : ''}`;

                const disabledAttribute = isPastDate ? 'disabled' : '';
                const disabledClasses = isPastDate ? 'cursor-not-allowed opacity-50' : 'cursor-pointer';

                taskElement.innerHTML = `
                    <div class="flex items-center gap-3">
                        <input type="checkbox" ${task.completed ? 'checked' : ''} ${disabledAttribute} class="task-checkbox h-5 w-5 rounded text-indigo-600 focus:ring-indigo-500 border-gray-300 dark:border-gray-600 dark:bg-gray-700 ${disabledClasses}">
                        <span class="${task.completed ? 'line-through' : ''}">${task.text}</span>
                    </div>
                    <button class="task-delete text-red-500 hover:text-red-700 ${disabledClasses}" ${disabledAttribute} aria-label="Remover Tarefa">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                    </button>
                `;
                tasksContainer.appendChild(taskElement);
            });

            taskList.appendChild(dayContainer);
        });
    };

    taskForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = taskInput.value.trim();
        if (text === '') return;

        const tasks = getTasks();
        const newTask = {
            id: Date.now(),
            text: text,
            completed: false,
            date: getTodayString()
        };

        tasks.push(newTask);
        saveTasks(tasks);
        renderTasks();
        taskInput.value = '';
    });

    taskList.addEventListener('click', (e) => {
        const tasks = getTasks();
        const today = getTodayString();

        // Toggle completed
        if (e.target.classList.contains('task-checkbox')) {
            const id = e.target.closest('[data-id]').dataset.id;
            const task = tasks.find(t => t.id == id);
            if (task.date < today) return; // Rule: Cannot modify past tasks

            task.completed = !task.completed;
            saveTasks(tasks);
            renderTasks();
        }

        // Delete task
        if (e.target.closest('.task-delete')) {
            const id = e.target.closest('[data-id]').dataset.id;
            const task = tasks.find(t => t.id == id);
            if (task.date < today) return; // Rule: Cannot modify past tasks

            const filteredTasks = tasks.filter(t => t.id != id);
            saveTasks(filteredTasks);
            renderTasks();
        }
    });

    renderTasks();

    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('/sw.js').then(registration => {
                console.log('ServiceWorker registration successful with scope: ', registration.scope);
            }, err => {
                console.log('ServiceWorker registration failed: ', err);
            });
        });
    }
});
