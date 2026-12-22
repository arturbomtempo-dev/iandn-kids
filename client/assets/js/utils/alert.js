function showAlert(message, type) {
    const container = document.getElementById('alert-container');

    if (!container) {
        return;
    }

    const alert = document.createElement('div');
    alert.className = `alert alert-${type}`;
    alert.setAttribute('role', 'alert');
    alert.textContent = message;

    container.replaceChildren(alert);
}
