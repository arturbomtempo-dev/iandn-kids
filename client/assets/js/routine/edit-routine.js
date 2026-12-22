(() => {
    const userId = requireAuth();

    if (!userId) {
        return;
    }

    const RELOAD_DELAY = 5000;
    const tableBody = document.getElementById('routine-body');

    const renderTask = (task) => `
        <button
            type="button"
            class="delete-task"
            data-task-id="${escapeHtml(task._id)}"
            aria-label="Excluir tarefa"
        >
            <i class="fa-solid fa-trash"></i>
        </button>
        <p>${escapeHtml(task.title)}</p>
    `;

    const renderAddTaskRow = () => {
        const row = tableBody.insertRow();

        row.insertCell().className = 'time-column';

        WEEKDAYS.forEach(() => {
            const cell = row.insertCell();

            cell.className = 'add-task-cell';
            cell.innerHTML = `
                <a href="./criar-tarefa.html">
                    <img src="../../assets/images/routine/add-button.png" alt="Adicionar tarefa" />
                </a>
            `;
        });
    };

    tableBody.addEventListener('click', (event) => {
        const deleteButton = event.target.closest('.delete-task');

        if (!deleteButton) {
            return;
        }

        deleteTask(deleteButton.dataset.taskId)
            .then(() => {
                showAlert('Tarefa removida com sucesso.', 'primary');
                setTimeout(() => window.location.reload(), RELOAD_DELAY);
            })
            .catch(() => showAlert('Erro ao remover tarefa.', 'danger'));
    });

    getTasks()
        .then((tasks) => {
            const userTasks = tasks.filter((task) => task.userId === userId);

            renderRoutineRows(tableBody, userTasks, renderTask);
            renderAddTaskRow();
        })
        .catch(() => showAlert('Erro ao encontrar tarefas.', 'danger'));
})();
