function getTasks() {
    return apiRequest('/tasks').then((data) => data.Tasks);
}

function createTask(task) {
    return apiRequest('/tasks', { method: 'POST', body: task });
}

function deleteTask(taskId) {
    return apiRequest(`/tasks/${taskId}`, { method: 'DELETE' });
}
