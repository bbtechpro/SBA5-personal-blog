// Global state
let posts = [];
let editingPostId = null;

const postForm = document.getElementById('post-form');
const titleInput = document.getElementById('post-title');
const contentInput = document.getElementById('post-content');
const titleError = document.getElementById('title-error');
const contentError = document.getElementById('content-error');
const postsList = document.getElementById('posts-list');

function loadPosts() {
    const storedPosts = localStorage.getItem('posts');
    if (storedPosts) {
        try {
            posts = JSON.parse(storedPosts);
        } catch {
            posts = [];
        }
    }
    renderPosts();
}

function savePosts() {
    localStorage.setItem('posts', JSON.stringify(posts));
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function renderPosts() {
    postsList.innerHTML = '';
    posts.forEach((post) => {
        const postItem = document.createElement('li');
        postItem.classList.add('post-item');
        postItem.innerHTML = `
            <h3>${escapeHtml(post.title)}</h3>
            <p>${escapeHtml(post.content)}</p>
            <button type="button" class="edit-btn" data-id="${post.id}">Edit</button>
            <button type="button" class="delete-btn" data-id="${post.id}">Delete</button>
        `;
        postsList.appendChild(postItem);
    });
}

function handleFormSubmit(event) {
    event.preventDefault();
    const title = titleInput.value.trim();
    const content = contentInput.value.trim();
    let isValid = true;
    if (!title) {
        titleError.textContent = 'Title is required.';
        isValid = false;
    } else {
        titleError.textContent = '';
    }
    if (!content) {
        contentError.textContent = 'Content is required.';
        isValid = false;
    } else {
        contentError.textContent = '';
    }
    if (!isValid) return;

    if (editingPostId !== null) {
        const post = posts.find((p) => p.id === editingPostId);
        if (post) {
            post.title = title;
            post.content = content;
            post.timestamp = new Date().toISOString();
        }
        editingPostId = null;
    } else {
        posts.push({
            id: Date.now(),
            title,
            content,
            timestamp: new Date().toISOString(),
        });
    }
    savePosts();
    renderPosts();
    postForm.reset();
}

function handlePostsListClick(event) {
    const deleteBtn = event.target.closest('.delete-btn');
    const editBtn = event.target.closest('.edit-btn');
    if (deleteBtn) {
        const postId = parseInt(deleteBtn.getAttribute('data-id'), 10);
        posts = posts.filter((post) => post.id !== postId);
        if (editingPostId === postId) {
            editingPostId = null;
            postForm.reset();
            titleError.textContent = '';
            contentError.textContent = '';
        }
        savePosts();
        renderPosts();
        return;
    }
    if (editBtn) {
        const postId = parseInt(editBtn.getAttribute('data-id'), 10);
        const postToEdit = posts.find((post) => post.id === postId);
        if (postToEdit) {
            editingPostId = postId;
            titleInput.value = postToEdit.title;
            contentInput.value = postToEdit.content;
            titleError.textContent = '';
            contentError.textContent = '';
        }
    }
}

postForm.addEventListener('submit', handleFormSubmit);
postsList.addEventListener('click', handlePostsListClick);

loadPosts();
