# Student Task Manager

## Project Description
Student Task Manager is a web application developed to help students organize and manage their academic tasks efficiently.

## Technologies Used
- React.js
- Node.js
- Express.js
- MongoDB
- Mongoose
- Axios
- HTML
- CSS
- JavaScript

## Features
- Add new tasks
- View tasks
- Mark tasks as completed
- Undo completed tasks
- Delete tasks
- Filter tasks by All, Pending and Completed
- Display total, completed and pending task statistics

## Project Structure

```text
Student-Task-Manager/
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── api.js
│   │   └── main.jsx
│   ├── public/
│   └── package.json
│
└── backend/
    ├── models/
    │   └── Task.js
    ├── routes/
    │   └── taskRoutes.js
    ├── server.js
    └── package.json
```

## Installation and Setup

### Backend Setup
1. Navigate to the backend folder.
2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file and configure your MongoDB connection string.
4. Start the backend:

```bash
npm run dev
```

### Frontend Setup
1. Navigate to the frontend folder.
2. Install dependencies:

```bash
npm install
```

3. Start the frontend:

```bash
npm run dev
```

## Project Status
Basic prototype developed using the MERN stack. Further testing and improvements are pending.

## Author
Khushi Soni
