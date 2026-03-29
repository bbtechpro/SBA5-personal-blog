// Global Variables/State: Plan how you’ll manage your posts (e.g., an array of post objects).
let posts = [];

// DOM Element Selection: Get references to your form, input fields, error message elements, post display area, etc.
const postForm = document.getElementById('post-form');
const titleInput = document.getElementById('post-title');
const contentInput = document.getElementById('post-content');
const titleError = document.getElementById('title-error');
const contentError = document.getElementById('content-error');
const postsList = document.getElementById('posts-list');

// Load Posts from localStorage: On script load, check localStorage for existing posts. If found, parse them and render them on the page.
function loadPosts() {
    const storedPosts = localStorage.getItem('posts');
    if (storedPosts) {
        posts = JSON.parse(storedPosts);
        renderPosts();
    }
}

// Render Posts Function: Create a function that takes the array of posts and dynamically creates the HTML to display them. Each post should include its title, content, an “Edit” button, and a “Delete” button. Ensure new posts are added to the display without needing a page refresh.
function renderPosts() {
    postsList.innerHTML = '';   // Clear existing posts
    posts.forEach(post => {
        const postItem = document.createElement('li');
        postItem.classList.add('post-item');
        postItem.innerHTML = `
            <h3>${post.title}</h3>
            <p>${post.content}</p>
            <button class="edit-btn" data-id="${post.id}">Edit</button>
            <button class="delete-btn" data-id="${post.id}">Delete</button>
        `;
        postsList.appendChild(postItem);
    });
}


// Handle New Post Form Submission:
function handleFormSubmit(event) {
    event.preventDefault(); // Prevent default form submission
    // Validate form inputs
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
    if (!isValid) return; // If validation fails, exit the function
    // Create new post object
    const newPost = {
        id: Date.now(), // Unique ID based on timestamp
        title,
        content,
        timestamp: new Date().toISOString()
    };
    // Add new post to local array
    posts.push(newPost);
    // Save updated posts to localStorage
    localStorage.setItem('posts', JSON.stringify(posts));
    // Re-render posts
    renderPosts();
    // Clear the form fields
    postForm.reset();
}
 
// Add an event listener to the form’s submit event.
postForm.addEventListener('submit', handleFormSubmit);

// Prevent the default form submission using event.preventDefault().
function handleFormSubmit(event) {
    event.preventDefault(); // Prevent default form submission

// Validate the form inputs (title and content are required). Display custom error messages if invalid.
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

// If valid, create a new post object (e.g., with id, title, content, timestamp).
    const newPost = {
        id: Date.now(), // Unique ID based on timestamp
        title,
        content,
        timestamp: new Date().toISOString()
    };
// Add the new post to your local array of posts.
    posts.push(newPost);

// Save the updated array of posts to localStorage (remember to JSON.stringify).
    localStorage.setItem('posts', JSON.stringify(posts));

// Re-render the list of posts on the page.
    renderPosts();

// Clear the form fields.
    postForm.reset();
}

// Handle Delete Post:
function handleDeletePost(event) {
    if (event.target.classList.contains('delete-btn')) {
        const postId = event.target.getAttribute('data-id');
        // Remove the post from your local array
        posts = posts.filter(post => post.id !== parseInt(postId));
        // Update localStorage
        localStorage.setItem('posts', JSON.stringify(posts));
        // Re-render the posts
        renderPosts();
    } else if (event.target.classList.contains('edit-btn')) {
        const postId = event.target.getAttribute('data-id');
        // Find the post to be edited
        const postToEdit = posts.find(post => post.id === parseInt(postId));
        // Populate the form with the post's data
        titleInput.value = postToEdit.title;
        contentInput.value = postToEdit.content;
    }
}

// Use event delegation or add event listeners to “Delete” buttons.
postsList.addEventListener('click', handleDeletePost);

// When a “Delete” button is clicked, identify the post to be deleted (e.g., using a data attribute for the post ID).

// Remove the post from your local array.
// Update localStorage.
// Re-render the posts.
renderPosts();

// Handle Edit Post:
function handleEditPost(event) {
    if (event.target.classList.contains('edit-btn')) {
        const postId = event.target.getAttribute('data-id');
        // Find the post to be edited
        const postToEdit = posts.find(post => post.id === parseInt(postId));
        // Populate the form with the post's data
        titleInput.value = postToEdit.title;
        contentInput.value = postToEdit.content;
    }   else if (event.target.classList.contains('delete-btn')) {
        const postId = event.target.getAttribute('data-id');
        // Remove the post from your local array
        posts = posts.filter(post => post.id !== parseInt(postId));
        // Update localStorage
        localStorage.setItem('posts', JSON.stringify(posts));
        // Re-render the posts
        renderPosts();
    }   
}

// Add event listeners to “Edit” buttons.
postsList.addEventListener('click', handleEditPost);

// When an “Edit” button is clicked, populate the form (or a dedicated edit form/modal) with the selected post’s title and content. You’ll need a way to track which post is being edited.

// Modify the form submission logic (or create a separate update function) to update the existing post in your local array instead of creating a new one.
function handleFormSubmit(event) {
    event.preventDefault(); // Prevent default form submission
    // Validate form inputs
    const title = titleInput.value.trim();

// Update localStorage.
localStorage.setItem('posts', JSON.stringify(posts));

// Re-render the posts.
renderPosts();

// Utility Functions (Optional but Recommended): Consider helper functions for tasks like generating unique IDs, saving to localStorage, loading from localStorage, etc.

