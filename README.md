# Personal Mini Task Manager

A full-stack task management application built with Node.js, Express.js, MongoDB and vanilla JavaScript.

The application allows users to create, view, update and delete tasks through a simple web interface backed by a RESTful API.

## Features

- **Task creation:** Create tasks with a name, description, priority and optional due date.
- **Task listing:** Retrieve and display all saved tasks.
- **Task editing:** Update task details and completion status.
- **Task deletion:** Remove tasks from the database.
- **Input validation:** Validate incoming data and reject invalid or unsupported fields.
- **Error handling:** Handle missing tasks, invalid IDs, validation errors and unexpected server errors.
- **Data persistence:** Store task records in MongoDB using Mongoose.
- **Responsive interface:** A clean interface designed to work across different screen sizes.

## Application Screenshots

Homepage
![Description of image](screenshots/homepage.png)


Task List
![Description of image](screenshots/task-list.png)


Edit Task
![Description of image](screenshots/edit-task.png)



## Technology Stack

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- Morgan
- CORS
- dotenv

**Frontend**
- HTML5
- CSS3
- Vanilla JavaScript
- Axios

## Project Structure

```text
Personal_Mini_Task_Manager/
|
├── screenshots/
│   ├── homepage.png
│   ├── task-list.png
│   └── edit-task.png
|
├── controllers/
│   └── tasks.js
│
├── db/
│   └── connect.js
│
├── middleware/
│   └── notfound.js
│
├── models/
│   └── task.js
│
├── public/
│   ├── browser-app.js
│   ├── edit-task.js
│   ├── index.html
│   ├── main.css
│   ├── normalize.css
│   └── task.html
│
├── route/
│   └── tasks.js
│
├── .env.example
├── .gitignore
├── app.js
├── LICENSE
├── package-lock.json
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 20.19.0 or later
- npm
- MongoDB database (local installation or MongoDB Atlas)

### Installation

1. Clone the repository:

```bash
git clone https://github.com/peak2/Personal_Mini_Task_Manager.git
```

2. Navigate into the project directory:

```bash
cd Personal_Mini_Task_Manager
```

3. Install dependencies:

```bash
npm install
```

4. Create a `.env` file in the project root using `.env.example` as a reference.

Configure the following environment variables:

```env
PORT=5022
MONGO_URI=your_mongodb_connection_string
```

Replace the MongoDB placeholder with your actual connection string.

5. Start the application in development mode:

```bash
`npm run dev` starts the application with Nodemon, which automatically restarts the server when files change.
```

Or start it normally:

```bash
`npm start` starts the application normally without Nodemon.
```

6. Open your browser:

```text
http://localhost:5022
```

## API Documentation

The API uses the following base URL:

```text
/api/v1/tasks
```

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Retrieve all tasks |
| GET | `/get-task/:id` | Retrieve a single task |
| POST | `/create-task` | Create a new task |
| PATCH | `/update-task/:id` | Update an existing task |
| DELETE | `/delete-task/:id` | Delete a task |

### Task Data Structure

A task contains the following fields:

| Field | Type | Description |
|---|---|---|
| name | String | Required task name |
| description | String | Optional task description |
| completed | Boolean | Completion status; defaults to false |
| priority | String | low, medium or high; defaults to medium |
| dueDate | Date | Optional task deadline |
| createdAt | Date | Automatically generated creation timestamp |
| updatedAt | Date | Automatically updated modification timestamp |

### Example: Create a Task

**POST** `/api/v1/tasks/create-task`

Request body:

```json
{
  "name": "Complete portfolio project",
  "description": "Prepare the task manager for GitHub",
  "priority": "high",
  "dueDate": "2027-01-15"
}
```

## Validation and Error Handling

The API includes request validation to:

- Require a valid task name.
- Enforce maximum lengths for task names and descriptions.
- Validate Boolean completion values.
- Restrict priority to supported values.
- Validate due dates.
- Reject unsupported request fields.
- Reject empty update requests.

Appropriate HTTP status codes are returned for successful operations, invalid requests, missing resources and unexpected server errors.

## Security and Maintenance

- Environment variables are used for database configuration.
- `.env` and `node_modules/` are excluded from Git.
- Incoming task data is validated before database operations.
- User-provided task text is escaped before being inserted into the frontend HTML.
- Dependencies are maintained through npm.

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

## Author

**PEAK2**

GitHub: [@peak2](https://github.com/peak2)