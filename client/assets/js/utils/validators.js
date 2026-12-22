const URL_PATTERN = /^(ftp|http|https):\/\/[^ "]+$/;
const BASE64_IMAGE_PATTERN = /^data:image\/(jpeg|png|gif|bmp|webp);base64,[A-Za-z0-9+/=]+$/;
const SPECIAL_CHARACTER_PATTERN = /[!@#$%^&*(),.?":{}|<>]/;
const PHONE_LENGTH = 15;

function isValidUrl(url) {
    return URL_PATTERN.test(url) || BASE64_IMAGE_PATTERN.test(url);
}

function validateUserData({ name, phone, password, confirmPassword }) {
    if (name.trim().length < 10) {
        return 'O nome do usuário deve ter pelo menos 10 caracteres.';
    }

    if (phone.length !== PHONE_LENGTH) {
        return 'Insira um número de telefone válido com DDD (formato: (XX) XXXXX-XXXX).';
    }

    if (password.trim().length < 8) {
        return 'A senha deve conter pelo menos 8 caracteres.';
    }

    if (!/[0-9]/.test(password)) {
        return 'A senha deve conter pelo menos um número.';
    }

    if (!/[a-zA-Z]/.test(password)) {
        return 'A senha deve conter pelo menos uma letra.';
    }

    if (!SPECIAL_CHARACTER_PATTERN.test(password)) {
        return 'A senha deve conter pelo menos um caractere especial.';
    }

    if (password !== confirmPassword) {
        return 'As senhas não coincidem.';
    }

    return null;
}

function validatePostData({ title, author, imageLink, content }) {
    if (title.trim().length < 5) {
        return 'O título da postagem deve ter pelo menos 5 caracteres.';
    }

    if (author.trim().length < 10) {
        return 'O nome do autor deve ter pelo menos 10 caracteres.';
    }

    if (!isValidUrl(imageLink)) {
        return 'O link da imagem deve ser uma URL válida.';
    }

    if (content.trim().length < 100) {
        return 'O texto da postagem deve ter pelo menos 100 caracteres.';
    }

    return null;
}
