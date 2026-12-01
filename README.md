# LUNARO

**Small steps. Greater things.**

LUNARO is a task management web app. You can create projects, add tasks to them, set due dates and priorities, and see what to do today. Every user has their own private data.

> This is a learning project. I built it step by step to practice the MERN stack (MongoDB, Express, React, Node.js).

```

## Features

- **Accounts:** register, log in, log out, and reset a forgotten password with a 6-digit code sent by email
- **Dashboard:** live numbers for total, pending, in progress, overdue and completed tasks, your projects, and a weekly calendar showing tasks by due date
- **Tasks:** create, edit, delete, and mark as done. Each task has a title, description, project, priority, status and due date
- **Today's Task:** a side panel on the dashboard (open tasks only) and a full page with edit and delete
- **All Tasks:** search, filter by status, priority, project and due date
- **Projects:** create, edit and delete projects with a color. Progress is calculated from the tasks inside each project
- **Private data:** every user only sees and changes their own tasks and projects
- **Friendly empty states:** a new account starts empty and tells you what to do next

## Tech stack

| Part | Tools |

| Frontend | React, Vite, Tailwind CSS, React Router, react-icons |
| Backend | Node.js, Express |
| Database | MongoDB (Atlas) with Mongoose |
| Security | bcryptjs for password hashing, JWT in an httpOnly cookie, express-rate-limit |


## Project structure

```

lunaro/
├── frontend/ React app
│ └── src/
│ ├── components/  
│ ├── context/  
│ ├── layouts/  
│ ├── pages/  
│ ├── services/  
│ └── utils/  
└── backend/ Express API
└── src/
├── config/  
 ├── models/  
 ├── routes/  
 ├── controllers/  
 ├── services/  
 ├── middleware/  
 └── validators/

````



## Getting started

### What  need

- [Node.js](https://nodejs.org) 18.11 or newer
- A free [MongoDB Atlas](https://www.mongodb.com/atlas) database (or any MongoDB)
- Git

### 1. Get the code

```bash
git clone https://github.com/Sowmiya1301/LUNARO.git
cd lunaro
````

### 2. Set up the backend

```bash
cd backend
npm install
```

Add .env files

```bash
npm run dev
```

You should see `MongoDB connected` and `LUNARO API running on http://localhost:5000`.

### 3. Set up the frontend

Open a **second terminal**:

```bash
cd frontend
npm install
```

Add `.env`, then start the app:

```bash
npm run dev
```

Open http://localhost:5173 and register your first account.

> You need both terminals running at the same time: backend on port 5000, frontend on port 5173.

## Environment variables

### backend/.env

| Name          | What it is                                                        |
| ------------- | ----------------------------------------------------------------- |
| `PORT`        | Port for the API (default `5000`)                                 |
| `MONGODB_URI` | Your MongoDB connection string                                    |
| `JWT_SECRET`  | A long random text used to sign logins. Keep it secret            |
| `CLIENT_URL`  | Address of the frontend, `http://localhost:5173` while developing |
| `SMTP_HOST`   | Mail server, `smtp.gmail.com` for Gmail                           |
| `SMTP_PORT`   | `465`                                                             |
| `SMTP_USER`   | The email address that sends the emails                           |
| `SMTP_PASS`   | The app password for that address (not your normal password)      |
| `MAIL_FROM`   | The sender name, for example `LUNARO <you@gmail.com>`             |

To make a random `JWT_SECRET`, run:

```bash
node --input-type=module -e "import {randomBytes} from 'crypto'; console.log(randomBytes(48).toString('hex'))"
```

### frontend/.env

| Name           | What it is                                                |
| -------------- | --------------------------------------------------------- |
| `VITE_API_URL` | `/api` (Vite forwards `/api` to the backend on port 5000) |

**Never commit a real `.env` file.** It is listed in `.gitignore`.

## Password reset emails

1. In your Google account, turn on **2-Step Verification**.
2. Create an **App password** and put it in `SMTP_PASS` (16 letters, no spaces).
3. Test it with `npm run mail-test -- you@example.com` inside `backend`.

While developing, if the email is not set up, the reset code is printed in the backend terminal.

## Useful commands

### Backend (`backend/`)

| Command                                | What it does                                                                                    |
| -------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `npm run dev`                          | Start the API and restart when files change                                                     |
| `npm start`                            | Start the API once                                                                              |
| `npm run seed -- you@example.com`      | Add sample projects and tasks to that account. **It deletes that account's current data first** |
| `npm run clear -- you@example.com`     | Delete all projects and tasks of that account                                                   |
| `npm run mail-test -- you@example.com` | Send a test email                                                                               |

### Frontend (`frontend/`)

| Command           | What it does                 |
| ----------------- | ---------------------------- |
| `npm run dev`     | Start the app in development |
| `npm run build`   | Make the production build    |
| `npm run preview` | Preview the production build |
| `npm run lint`    | Check the code for problems  |

## API

Everything except `auth` and `health` needs a logged-in user (the login cookie).

| Method | URL                         | What it does                                         |
| ------ | --------------------------- | ---------------------------------------------------- |
| GET    | `/api/health`               | Check that the API is running                        |
| POST   | `/api/auth/register`        | Create an account                                    |
| POST   | `/api/auth/login`           | Log in                                               |
| POST   | `/api/auth/logout`          | Log out                                              |
| GET    | `/api/auth/me`              | Get the logged-in user                               |
| POST   | `/api/auth/forgot-password` | Send a reset code to an email                        |
| POST   | `/api/auth/reset-password`  | Set a new password with the code                     |
| GET    | `/api/tasks`                | List your tasks                                      |
| POST   | `/api/tasks`                | Create a task                                        |
| GET    | `/api/tasks/:id`            | Get one task                                         |
| PUT    | `/api/tasks/:id`            | Update a task                                        |
| DELETE | `/api/tasks/:id`            | Delete a task                                        |
| GET    | `/api/projects`             | List your projects                                   |
| POST   | `/api/projects`             | Create a project                                     |
| PUT    | `/api/projects/:id`         | Update a project                                     |
| DELETE | `/api/projects/:id`         | Delete a project (its tasks stay, without a project) |

## How security works

- Passwords are **hashed** with bcrypt. The real password is never stored.
- The login token lives in an **httpOnly cookie**, so JavaScript on the page cannot read it.
- Every task and project belongs to a user, and every database query includes that user. Asking for someone else's data returns "not found".
- Login and reset routes have a **rate limit** to slow down password guessing.
- Reset codes expire after 10 minutes, work only once, allow 5 wrong tries, and are stored hashed.
- After a password reset, all older logins stop working.
- Wrong email and wrong password give the same message, so nobody can find out which emails have accounts.

## Common problems

| Problem                                          | What to do                                                                                           |
| ------------------------------------------------ | ---------------------------------------------------------------------------------------------------- |
| `502` or `ECONNREFUSED` in the frontend terminal | The backend is not running. Start it with `npm run dev` in `backend`                                 |
| `401 Unauthorized` on `/api/auth/me`             | Normal when you are not logged in                                                                    |
| "Please log in" after you registered             | The browser did not keep the cookie. Open the app at `http://localhost:5173` and clear the site data |
| Backend crashes with "Cannot find package"       | Run `npm install` inside `backend`                                                                   |
| Backend does not see a changed `.env`            | Stop it with `Ctrl+C` and start it again                                                             |
| Reset email does not arrive                      | Check the spam folder, and run `npm run mail-test` to find the error                                 |

## Not built yet

- A full Calendar page (the dashboard already has a weekly calendar)
- Teams, assigning tasks to other users, and admin controls
- Messages, notifications and reports
- Automated tests
- Deployment

## Author

Made by YOUR NAME.
