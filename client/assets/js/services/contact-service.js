function createContact(contact) {
    return apiRequest('/contacts/', { method: 'POST', body: contact });
}
