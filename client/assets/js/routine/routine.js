(() => {
    const userId = requireAuth();

    if (!userId) {
        return;
    }

    const tableBody = document.getElementById('routine-body');
    const searchForm = document.getElementById('search-form');
    const searchInput = document.getElementById('task-search');

    let tasks = [];

    const renderRoutine = () => {
        const searchTerm = searchInput.value.toLowerCase();
        const filteredTasks = tasks.filter(
            (task) => task.userId === userId && task.title.toLowerCase().includes(searchTerm)
        );

        while (tableBody.rows.length > 1) {
            tableBody.deleteRow(1);
        }

        renderRoutineRows(tableBody, filteredTasks, (task) => `<p>${escapeHtml(task.title)}</p>`);
    };

    searchForm.addEventListener('submit', (event) => {
        event.preventDefault();
        renderRoutine();
    });

    getTasks()
        .then((data) => {
            tasks = data;
            renderRoutine();
        })
        .catch(() => showAlert('Erro ao encontrar tarefas.', 'danger'));
})();
