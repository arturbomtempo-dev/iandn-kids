(() => {
    const nav = document.querySelector('header nav');

    if (!nav) {
        return;
    }

    const toggleNavbar = () => nav.classList.toggle('nav-open');

    document
        .querySelectorAll('header nav a, header .nav-toggle')
        .forEach((element) => element.addEventListener('click', toggleNavbar));
})();
