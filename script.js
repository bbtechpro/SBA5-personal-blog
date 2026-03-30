
// Utility Function: Storage helper object
const Storage = {
    save: (data) => localStorage.setItem('posts', JSON.stringify(data)),
    load: () => {
        try {
            return JSON.parse(localStorage.getItem('posts')) || [];
        } catch {
            return [];
        }
    }
};

// Global variables/state
let posts = [];
let editingPostId = null;

// DOM Element Selection: Get references to your form, input fields, error message elements, post display area, etc.
const postForm = document.getElementById('post-form');
const titleInput = document.getElementById('post-title');
const contentInput = document.getElementById('post-content');
const titleError = document.getElementById('title-error');
const contentError = document.getElementById('content-error');
const postsList = document.getElementById('posts-list');
const submitBtn = postForm.querySelector('button[type="submit"]');

// Load Posts from localStorage: On script load, check localStorage for existing posts. If found, parse them and render them on the page.
function loadPosts() {
    posts = Storage.load();
    renderPosts();
}

function savePosts() {
    Storage.save(posts);
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Render Posts Function: Create a function that takes the array of posts and dynamically creates the HTML to display them. Each post should include its title, content, an “Edit” button, and a “Delete” button. Ensure new posts are added to the display without needing a page refresh.
function renderPosts() {
    postsList.innerHTML = '';
    const fragment = document.createDocumentFragment();

    posts.forEach((post) => {
        const postItem = document.createElement('li');
        postItem.className = 'post-item';
        postItem.innerHTML = `
            <h3>${escapeHtml(post.title)}</h3>
            <p>${escapeHtml(post.content)}</p>
            <div class="actions">
                <button class="edit-btn" data-id="${post.id}">Edit</button>
                <button class="delete-btn" data-id="${post.id}">Delete</button>
            </div>
        `;
        fragment.appendChild(postItem);
    });
    postsList.appendChild(fragment);
}

// Handle New Post Form Submission:
// Add an event listener to the form’s submit event.
// Prevent the default form submission using event.preventDefault().
// Validate the form inputs (title and content are required). Display custom error messages if invalid.
// If valid, create a new post object (e.g., with id, title, content, timestamp).
// Add the new post to your local array of posts.
// Save the updated array of posts to localStorage (remember to JSON.stringify).
// Re-render the list of posts on the page.
// Clear the form fields.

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
            id: Date.now(), // Unique ID
            title,
            content,
            timestamp: new Date().toISOString(),
        });
    }
    
    savePosts();
    renderPosts();
    postForm.reset();
    submitBtn.textContent = 'Create Post';
}

// Handle Delete Post:
// Use event delegation or add event listeners to “Delete” buttons.
// When a “Delete” button is clicked, identify the post to be deleted (e.g., using a data attribute for the post ID).
// Remove the post from your local array.

// Handle Edit Post:
// Add event listeners to “Edit” buttons.
// When an “Edit” button is clicked, populate the form (or a dedicated edit form/modal) with the selected post’s title and content. You’ll need a way to track which post is being edited.
// Modify the form submission logic (or create a separate update function) to update the existing post in your local array instead of creating a new one.
// Update localStorage.
// Re-render the posts.
function handlePostsListClick(event) {
    const deleteBtn = event.target.closest('.delete-btn');
    const editBtn = event.target.closest('.edit-btn');
    
    if (deleteBtn) {
        const postId = parseInt(deleteBtn.getAttribute('data-id'), 10);
        posts = posts.filter((post) => post.id !== postId);
        
        if (editingPostId === postId) {
            editingPostId = null;
            postForm.reset();
            submitBtn.textContent = 'Create Post';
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
            submitBtn.textContent = 'Update Post';
        }
    }
}

postForm.addEventListener('submit', handleFormSubmit);
postsList.addEventListener('click', handlePostsListClick);

loadPosts();
