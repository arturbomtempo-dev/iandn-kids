const SESSION_USER_KEY = 'userId';
const EDIT_POST_KEY = 'editPostId';
const LOGIN_PAGE = '../usuario/login.html';
const PROFILE_PAGE = '../usuario/editar-informacoes.html';

function getLoggedUserId() {
    return localStorage.getItem(SESSION_USER_KEY);
}

function setLoggedUserId(userId) {
    localStorage.setItem(SESSION_USER_KEY, userId);
}

function clearSession() {
    localStorage.removeItem(SESSION_USER_KEY);
}

function requireAuth() {
    const userId = getLoggedUserId();

    if (!userId) {
        Swal.fire({
            title: 'Acesso restrito',
            text: 'Por favor, faça login para continuar.',
            icon: 'warning',
            confirmButtonColor: '#d6bdff',
        }).then(() => window.location.replace(LOGIN_PAGE));
    }

    return userId;
}

function redirectIfAuthenticated() {
    if (!getLoggedUserId()) {
        return false;
    }

    window.location.replace(PROFILE_PAGE);
    return true;
}

document.getElementById('logout')?.addEventListener('click', clearSession);
