document.querySelectorAll('.password-toggle').forEach((toggle) => {
    const input = document.getElementById(toggle.dataset.target);

    toggle.addEventListener('click', () => {
        const isHidden = input.type === 'password';

        input.type = isHidden ? 'text' : 'password';
        toggle.classList.toggle('fa-eye', !isHidden);
        toggle.classList.toggle('fa-eye-slash', isHidden);
    });
});
