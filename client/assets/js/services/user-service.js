function getUsers() {
    return apiRequest('/users').then((data) => data.Users);
}

function getUserById(userId) {
    return apiRequest(`/users/search/${userId}`).then((data) => data.User);
}

function createUser(user) {
    return apiRequest('/users', { method: 'POST', body: user });
}

function updateUser(userId, user) {
    return apiRequest(`/users/${userId}`, { method: 'PUT', body: user });
}

function deleteUser(userId) {
    return apiRequest(`/users/${userId}`, { method: 'DELETE' });
}
