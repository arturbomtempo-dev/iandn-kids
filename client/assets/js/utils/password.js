const RANDOM_PASSWORD_CHARACTERS =
    'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+{}|:?-=[];/';
const RANDOM_PASSWORD_LENGTH = 10;

function hashPassword(password) {
    return CryptoJS.SHA256(password).toString();
}

function generateRandomPassword() {
    const randomValues = crypto.getRandomValues(new Uint32Array(RANDOM_PASSWORD_LENGTH));

    return Array.from(
        randomValues,
        (value) => RANDOM_PASSWORD_CHARACTERS[value % RANDOM_PASSWORD_CHARACTERS.length]
    ).join('');
}
