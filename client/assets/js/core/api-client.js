const API_BASE_URL = 'https://iandn-kids-server.vercel.app';
const API_TOKEN = 'gPqH84KLJz5SjcP';

async function apiRequest(path, { method = 'GET', body } = {}) {
    const headers = { Authorization: `Bearer ${API_TOKEN}` };
    const options = { method, headers };

    if (body !== undefined) {
        headers['Content-Type'] = 'application/json';
        options.body = JSON.stringify(body);
    }

    const response = await fetch(`${API_BASE_URL}${path}`, options);
    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || `Request failed with status ${response.status}`);
    }

    return data;
}
