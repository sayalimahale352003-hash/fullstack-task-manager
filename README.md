# Full Stack Task Management Application

A responsive full-stack Task Management Application built using React.js, Node.js, Express.js, and SQLite. The application allows users to register, log in, and manage their personal tasks with secure JWT authentication.

## 🚀 Features

### Backend
- User registration and login
- Password hashing using bcrypt
- JWT-based authentication
- Protected API routes
- Create, read, update, and delete tasks (CRUD)
- User-specific task management
- Input validation
- SQLite database integration

### Frontend
- Responsive React.js user interface
- User registration and login pages
- Task listing and task details
- Create and edit tasks
- Delete tasks
- Task status management
- API integration using Axios
- Loading and error handling
- Client-side form validation
- Navigation using React Router

## 🛠️ Technologies Used

| Frontend | Backend | Database & Tools |
|---|---|---|
| React.js | Node.js | SQLite |
| Vite | Express.js | Git & GitHub |
| React Router | JWT | Postman |
| JavaScript | bcryptjs | npm |
| CSS3 | REST API | VS Code |

## 📁 Project Structure

```text
fullstack-task-manager/
│
├── task-management-api/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   └── routes/
│   ├── .env.example
│   ├── package.json
│   └── README.md
│
├── task-management-react/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   ├── api.js
│   │   └── style.css
│   ├── .env.example
│   ├── package.json
│   └── README.md
│
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/sayalimahale352003-hash/fullstack-task-manager.git
cd fullstack-task-manager
```

### 2. Backend Setup

Open a terminal:

```bash
cd task-management-api
npm install
```

Configure your environment variables using `.env.example` as a reference. Create a `.env` file and provide the required values.

Start the backend:

```bash
npm run dev
```

The backend runs at:

`http://localhost:5000`

### 3. Frontend Setup

Open another terminal:

```bash
cd task-management-react
npm install
```

Create a `.env` file using `.env.example` and configure the backend API URL according to the variable expected by the frontend.

Start the frontend:

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

## 🔗 API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login user |

### Tasks

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Get all user tasks |
| POST | `/api/tasks` | Create a new task |
| GET | `/api/tasks/:id` | Get task details |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

Protected task endpoints require a valid JWT authentication token.

## 📸 Screenshots

Add your application screenshots here.

Suggested screenshots:
- Registration Page
  ```markdown
![Login Page](Register.png)
- Login Page
   ```markdown
![Login Page](Login.png)
- Task Dashboard
   ```markdown
![Login Page](TaskManager.png)
- Create Task Page
   ```markdown
![Login Page](CreateTask.png)
- Task Delete Page
   ```markdown
![Login Page](DeleteTask.png)
- Task Detalies
   ```markdown
![Login Page](ViewTask.png)
- Task Edit page
   ```markdown
![Login Page](EditTask.png)
  



## 🔐 Security

- Passwords are securely hashed using bcrypt.
- JWT authentication protects private task routes.
- Users can access only their own tasks.
- Environment variables are used for sensitive configuration.

## 👩‍💻 Author

**Sayali Mahale**

- GitHub: https://github.com/sayalimahale352003-hash

## 📄 License

This project is developed for educational and internship task purposes.
