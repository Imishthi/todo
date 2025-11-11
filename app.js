// LocalStorage keys
const USERS_KEY = 'todoUsers';
const TASKS_KEY = 'todoTasks';
const SESSION_KEY = 'currentUser';

// Initialize data if not exists
function initializeData() {
    if (!localStorage.getItem(USERS_KEY)) {
        localStorage.setItem(USERS_KEY, JSON.stringify([]));
    }
    if (!localStorage.getItem(TASKS_KEY)) {
        localStorage.setItem(TASKS_KEY, JSON.stringify([]));
    }
}

// Generate unique ID
function generateId() {
    return '_' + Math.random().toString(36).substr(2, 9);
}

// Get all users
function getAllUsers() {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
}

// Save users
function saveUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

// Get all tasks
function getAllTasks() {
    return JSON.parse(localStorage.getItem(TASKS_KEY)) || [];
}

// Save tasks
function saveTasks(tasks) {
    localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
}

// Get current logged-in user
function getCurrentUser() {
    return JSON.parse(localStorage.getItem(SESSION_KEY)) || null;
}

// Set current session
function setCurrentSession(user) {
    localStorage.setItem(SESSION_KEY, JSON.stringify(user));
}

// Clear session
function clearSession() {
    localStorage.removeItem(SESSION_KEY);
}

// Show notification
function showNotification(message, type = 'error') {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type}`;
    alertDiv.textContent = message;
    
    // Insert at the top of the page
    const container = document.querySelector('.container');
    container.insertBefore(alertDiv, container.firstChild);
    
    // Remove after 3 seconds
    setTimeout(() => {
        alertDiv.remove();
    }, 3000);
}

// Toggle between pages
function togglePage(pageName) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(pageName).classList.add('active');
}

// ==================== LOGIN ====================
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const username = document.getElementById('loginUsername').value.trim();
    const password = document.getElementById('loginPassword').value;
    
    const users = getAllUsers();
    const user = users.find(u => u.username === username && u.password === password);
    
    if (user) {
        setCurrentSession(user);
        document.getElementById('loginUsername').value = '';
        document.getElementById('loginPassword').value = '';
        loadDashboard();
        showNotification('Login successful!', 'success');
    } else {
        showNotification('Invalid username or password', 'error');
    }
});

// ==================== SIGNUP ====================
document.getElementById('signupForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const username = document.getElementById('signupUsername').value.trim();
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    // Validation
    if (username.length < 3) {
        showNotification('Username must be at least 3 characters long', 'error');
        return;
    }
    
    if (password.length < 6) {
        showNotification('Password must be at least 6 characters long', 'error');
        return;
    }
    
    if (password !== confirmPassword) {
        showNotification('Passwords do not match', 'error');
        return;
    }
    
    const users = getAllUsers();
    
    // Check if username already exists
    if (users.find(u => u.username === username)) {
        showNotification('Username already exists', 'error');
        return;
    }
    
    // Create new user
    const newUser = {
        id: generateId(),
        username: username,
        password: password
    };
    
    users.push(newUser);
    saveUsers(users);
    
    // Clear form
    document.getElementById('signupUsername').value = '';
    document.getElementById('signupPassword').value = '';
    document.getElementById('confirmPassword').value = '';
    
    showNotification('Account created successfully! Please login.', 'success');
    setTimeout(() => {
        togglePage('loginPage');
    }, 1500);
});

// ==================== DASHBOARD ====================
function loadDashboard() {
    const currentUser = getCurrentUser();
    if (!currentUser) {
        togglePage('loginPage');
        return;
    }
    
    document.getElementById('userName').textContent = currentUser.username;
    togglePage('dashboardPage');
    displayUserTasks();
}

// Display user's tasks
function displayUserTasks() {
    const currentUser = getCurrentUser();
    const allTasks = getAllTasks();
    const userTasks = allTasks.filter(task => task.userId === currentUser.id);
    
    const tasksList = document.getElementById('tasksList');
    tasksList.innerHTML = '';
    
    if (userTasks.length === 0) {
        tasksList.innerHTML = '<div class="empty-state"><p>No tasks yet. Create one to get started!</p></div>';
        return;
    }
    
    userTasks.forEach(task => {
        const taskElement = createTaskElement(task);
        tasksList.appendChild(taskElement);
    });
}

// Create task element
function createTaskElement(task) {
    const div = document.createElement('div');
    div.className = `task-item ${task.status === 'completed' ? 'completed' : ''}`;
    div.innerHTML = `
        <div class="task-content">
            <div class="task-title">${escapeHtml(task.title)}</div>
            <div class="task-status">Status: ${task.status}</div>
        </div>
        <div class="task-actions">
            <button class="task-btn task-btn-toggle" onclick="toggleTaskStatus('${task.id}')">${task.status === 'completed' ? 'Mark Pending' : 'Mark Done'}</button>
            <button class="task-btn task-btn-delete" onclick="deleteTask('${task.id}')">Delete</button>
        </div>
    `;
    return div;
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Add new task
function addTask() {
    const currentUser = getCurrentUser();
    const taskTitle = document.getElementById('taskTitle').value.trim();
    
    if (!taskTitle) {
        showNotification('Please enter a task title', 'error');
        return;
    }
    
    const newTask = {
        id: generateId(),
        userId: currentUser.id,
        title: taskTitle,
        status: 'pending'
    };
    
    const tasks = getAllTasks();
    tasks.push(newTask);
    saveTasks(tasks);
    
    document.getElementById('taskTitle').value = '';
    displayUserTasks();
    showNotification('Task added successfully!', 'success');
}

// Toggle task status
function toggleTaskStatus(taskId) {
    const tasks = getAllTasks();
    const task = tasks.find(t => t.id === taskId);
    
    if (task) {
        task.status = task.status === 'completed' ? 'pending' : 'completed';
        saveTasks(tasks);
        displayUserTasks();
        showNotification(`Task marked as ${task.status}!`, 'success');
    }
}

// Delete task
function deleteTask(taskId) {
    if (!confirm('Are you sure you want to delete this task?')) {
        return;
    }
    
    let tasks = getAllTasks();
    tasks = tasks.filter(t => t.id !== taskId);
    saveTasks(tasks);
    displayUserTasks();
    showNotification('Task deleted successfully!', 'success');
}

// Logout
function logout() {
    if (confirm('Are you sure you want to logout?')) {
        clearSession();
        document.getElementById('taskTitle').value = '';
        togglePage('loginPage');
        showNotification('Logged out successfully!', 'success');
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    initializeData();
    
    const currentUser = getCurrentUser();
    if (currentUser) {
        loadDashboard();
    } else {
        togglePage('loginPage');
    }
});

// Allow pressing Enter in input fields
document.getElementById('taskTitle').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addTask();
    }
});
