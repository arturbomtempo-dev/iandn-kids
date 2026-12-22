(() => {
    const userId = requireAuth();

    if (!userId) {
        return;
    }

    const form = document.getElementById('task-form');
    const titleInput = document.getElementById('task-title');
    const weekDayInput = document.getElementById('task-weekday');
    const timeInput = document.getElementById('task-time');

    bindMask(titleInput, capitalizeWords);

    form.addEventListener('submit', async (event) => {
        event.preventDefault();

        if (!form.checkValidity()) {
            showAlert('Preencha o formulário corretamente.', 'warning');
            return;
        }

        if (titleInput.value.trim().length < 5) {
            showAlert('O título da tarefa deve ter pelo menos 5 caracteres.', 'warning');
            return;
        }

        try {
            await createTask({
                title: titleInput.value,
                weekDay: weekDayInput.value,
                time: timeInput.value,
                userId,
            });
            showAlert('Tarefa criada com sucesso.', 'success');
            form.reset();
        } catch {
            showAlert('Erro ao criar tarefa.', 'danger');
        }
    });
})();
