function getPosts() {
    return apiRequest('/posts').then((data) => data.Posts);
}

function getPostById(postId) {
    return apiRequest(`/posts/search/${postId}`).then((data) => data.Post);
}

function createPost(post) {
    return apiRequest('/posts', { method: 'POST', body: post }).then((data) => data.Post);
}

function updatePost(postId, post) {
    return apiRequest(`/posts/${postId}`, { method: 'PUT', body: post });
}

function deletePost(postId) {
    return apiRequest(`/posts/${postId}`, { method: 'DELETE' });
}
