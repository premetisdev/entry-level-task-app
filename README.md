# Task Manager

A simple Task Manager application built with **React** for the frontend and **Spring Boot** for the backend.

The application allows users to:

- Create new tasks.
- View a list of existing tasks.

Each task contains the following fields:

- **Id** - The unique identifier of the task.
- **Title** – The title of the task.
- **Description** – A short description of the task.

## Project Structure

The repository is organized into two main directories:

```text
entry-level-task-app/
│
├── frontend/    # React application
│
└── backend/     # Spring Boot application
```

## Prerequisites

Before running the application, make sure you have installed:

- [Git](<https://git-scm.com/>)
- [Node.js and npm](<https://nodejs.org/>)
- [Java JDK 21 or above](<https://www.oracle.com/java/technologies/downloads/>)

## Getting Started

### 1\. Clone the Repository

Open a terminal and run:

```bash
git clone https://github.com/premetisdev/entry-level-task-app.git
```

Navigate into the project directory:

```bash
cd entry-level-task-app
```

### 2\. Run the Backend (Spring Boot)

Navigate to the backend directory:

```bash
cd backend
```

Run the following command according to your OS:

**Windows:**

```bash
mvnw.cmd spring-boot:run
```

**Linux / macOS:**

```bash
./mvnw spring-boot:run
```

The Spring Boot application will start on port `8080`.

### 3\. Run the Frontend (React)

Open a **new terminal window** and navigate to the frontend directory:

```bash
cd entry-level-task-app/frontend
```

Install the dependencies:

```bash
npm install
```

Start the React development server:

```bash
npm run dev
```

The React application will start on port `5173`.

## Running the Application

To use the application:

1. Make sure the Spring Boot backend is running.
2. Make sure the React frontend is running.
3. Open the frontend URL `http://localhost:5173` displayed in your terminal.
4. Create new tasks by providing a title and description.
5. View the list of created tasks.

## Technologies Used

- **Frontend:** React
- **Backend:** Java, Spring Boot
- **Database** H2 Database
- **Version Control:** Git

## Notes

- Both the frontend and backend must be running for the application to work correctly.
- The application provides basic task creation and task listing functionality.
