# Todo Application

A simple yet powerful Todo application built with vanilla JavaScript, HTML, and CSS. This application includes user authentication, session management, and task management features.

## Features

✨ **User Authentication**
- Sign up with username and password
- Login with credentials
- Session management
- Logout functionality

📝 **Task Management**
- Create new tasks
- Mark tasks as completed/pending
- Delete tasks
- View only personal tasks

🔒 **Data Storage**
- All data stored locally in browser (LocalStorage)
- Unique user IDs
- Unique task IDs
- User-specific task isolation

## Project Structure

```
todo/
├── index.html      - HTML structure
├── styles.css      - Styling and responsive design
├── app.js          - JavaScript logic
└── README.md       - This file
```

## How to Use

### 1. Getting Started
- Open `index.html` in your web browser
- You'll see the login page

### 2. Create an Account
- Click "Don't have an account? Sign Up"
- Enter a username (minimum 3 characters)
- Enter a password (minimum 6 characters)
- Confirm your password
- Click "Sign Up"
- You'll be redirected to login

### 3. Login
- Enter your username and password
- Click "Login"
- You'll be redirected to the dashboard

### 4. Manage Tasks
- **Add Task**: Type task title in input field and click "Add Task" (or press Enter)
- **Complete Task**: Click "Mark Done" to mark a task as completed
- **Pending Task**: Click "Mark Pending" to mark a task as pending again
- **Delete Task**: Click "Delete" to remove a task

### 5. Logout
- Click "Logout" button in the top-right corner

## Data Structure

### Users Data (Stored in LocalStorage)
```json
{
  "id": "unique_user_id",
  "username": "username",
  "password": "password"
}
```

### Tasks Data (Stored in LocalStorage)
```json
{
  "id": "unique_task_id",
  "userId": "associated_user_id",
  "title": "task_title",
  "status": "pending or completed"
}
```

## Key Features Explanation

### Session Management
- User session is stored in LocalStorage
- When user logs in, their data is stored as current session
- Session persists even after page refresh
- Session is cleared when user logs out

### User Isolation
- Each task is linked to a specific user via `userId`
- Dashboard only displays tasks belonging to logged-in user
- Tasks from other users are never visible

### Unique Identifiers
- Each user gets a unique ID upon signup
- Each task gets a unique ID upon creation
- IDs are generated using `generateId()` function

## Security Notes

⚠️ **Important**: This is a client-side application for demonstration purposes.

For production use:
- Never store passwords in plain text
- Implement server-side authentication
- Use proper password hashing (bcrypt, etc.)
- Use secure sessions/tokens (JWT, etc.)
- Validate data on server
- Use HTTPS
- Implement rate limiting
- Add CSRF protection

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge
- All modern browsers with LocalStorage support

## Technologies Used

- **HTML5** - Structure
- **CSS3** - Styling with Flexbox and Gradients
- **Vanilla JavaScript** - Logic and DOM manipulation
- **LocalStorage API** - Data persistence

## Responsive Design

The application is fully responsive and works well on:
- Desktop computers
- Tablets
- Mobile phones

## Tips

1. **Task Management**: Click "Mark Done" to complete tasks. Completed tasks will have a strikethrough effect.
2. **Quick Add**: Press Enter while in the task title input field to quickly add a task.
3. **Session Persistence**: Your login session will persist if you refresh the page.
4. **Data Privacy**: Only you can see your tasks when logged in.

## Future Enhancements

Potential features to add:
- Edit tasks
- Task due dates
- Task categories/tags
- Task priority levels
- Search and filter tasks
- Dark mode
- Export tasks to CSV/JSON
- Backend API integration
- Cloud storage
- Task reminders

## License

This project is free to use and modify.

---

**Created**: November 11, 2025

Enjoy organizing your tasks! 📋
