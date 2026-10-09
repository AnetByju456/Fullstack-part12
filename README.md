# Full Stack Open – Part 12: Containers

This repository contains my solutions and practical work for **Part 12 of the [Full Stack Open course](https://fullstackopen.com/en/part12/)**, which focuses on containers and containerized application development.

The repository includes Docker exercises, containerized applications, automated tests, and a containerized development environment for my own full-stack Phonebook application.

## Repository Structure

```text
fs-containers/
├── .github/
├── answers/
│   ├── exercise1.txt
│   └── exercise2.txt
├── express-server/
├── hello-world/
├── todo-app/
├── todo-tests/
├── my-app-phonebook/
│   ├── frontend/
│   │   └── dev.Dockerfile
│   ├── backend/
│   │   └── dev.Dockerfile
│   ├── nginx.dev.conf
│   ├── docker-compose.dev.yml
│   └── README.md
├── .gitignore
└── README.md
```

## Work Completed

### 1. Docker Fundamentals

Practised the fundamentals of containerization, including:

- Downloading and running Docker images.
- Creating and running containers.
- Working with Linux containers.
- Understanding the relationship between Docker images and containers.
- Running a simple Express server in a Docker container.

The exercise answers are stored in the `answers/` directory.

### 2. Express Server

Created a simple Express server and containerized it using Docker.

The project is located in:

```text
express-server/
```

### 3. Todo Application

Worked on containerizing the Todo application and configuring its development environment.

The project is located in:

```text
todo-app/
```

The work includes Docker configuration and application setup involving the backend, frontend, and supporting services.

### 4. Automated Testing with Playwright

Worked with Playwright to run automated tests for the Todo application.

The tests are located in:

```text
todo-tests/
```

Configured the tests to run reliably with a single worker:

```bash
npx playwright test --workers=1
```

The seven Playwright tests passed during the exercise work.

### 5. Containerized Development Environment for My Phonebook Application

**Exercise 12.22**

Created a containerized development environment for my own full-stack Phonebook application.

Original application repository:

[Phonebook Full Stack – GitHub](https://github.com/AnetByju456/Phonebook-fullstack)

The copied application is located in:

```text
my-app-phonebook/
```

#### Technologies Used

- **Frontend:** React and Vite
- **Backend:** Node.js and Express
- **Database:** MongoDB
- **Reverse proxy:** Nginx
- **Containerization:** Docker and Docker Compose

#### Development Environment

The development environment consists of four services:

| Service  | Purpose                                                                  |
| -------- | ------------------------------------------------------------------------ |
| Frontend | Runs the React application using Vite's development server.              |
| Backend  | Runs the Express API and connects to MongoDB.                            |
| MongoDB  | Stores Phonebook contact information.                                    |
| Nginx    | Routes browser requests to the frontend and API requests to the backend. |

The configuration files are:

- `my-app-phonebook/frontend/dev.Dockerfile`
- `my-app-phonebook/backend/dev.Dockerfile`
- `my-app-phonebook/nginx.dev.conf`
- `my-app-phonebook/docker-compose.dev.yml`

#### Running the Phonebook Development Environment

Run the following commands from the repository root.

**Start the containers:**

```powershell
docker compose -f .\my-app-phonebook\docker-compose.dev.yml up --build -d
```

**Check the running containers:**

```powershell
docker compose -f .\my-app-phonebook\docker-compose.dev.yml ps
```

**View the application:**

Open the following address in a browser:

http://localhost:8080

**Test the Phonebook API:**

```powershell
Invoke-RestMethod "http://localhost:8080/api/persons"
```

**View the container logs:**

```powershell
docker compose -f .\my-app-phonebook\docker-compose.dev.yml logs
```

**Stop the development environment:**

```powershell
docker compose -f .\my-app-phonebook\docker-compose.dev.yml down
```

The MongoDB data is stored in a named Docker volume so that it can persist when the containers are stopped and removed.

## Development Tools

The tools used throughout this work include:

- Docker Desktop
- Docker Compose
- Node.js and npm
- Express
- React and Vite
- MongoDB
- Nginx
- Playwright
- Git and GitHub
- Visual Studio Code

## Original Phonebook Application

The Phonebook application used for Exercise 12.22 is maintained in its own repository:

https://github.com/AnetByju456/Phonebook-fullstack

This repository contains the containerized development setup created for the exercise.



## Exercise 12.23 – My Containerized Production Environment

Created a production environment for my Phonebook full-stack application using Docker and Docker Compose.

### Production Architecture

The production environment includes:

* **Frontend:** React and Vite, built into static files and served by Nginx.
* **Backend:** Node.js and Express running in production mode.
* **Database:** MongoDB with persistent storage using a named Docker volume.
* **Reverse proxy:** Nginx routes frontend requests and forwards API requests to the backend.

### Production Configuration Files

* `my-app-phonebook/frontend/Dockerfile`
* `my-app-phonebook/backend/Dockerfile`
* `my-app-phonebook/nginx.conf`
* `my-app-phonebook/docker-compose.yml`

The development configuration files from Exercise 12.22 are retained.

### Running the Production Environment

From the repository root, start the production services with:

```powershell
docker compose -f .\my-app-phonebook\docker-compose.yml up --build -d
```

Check the running services:

```powershell
docker compose -f .\my-app-phonebook\docker-compose.yml ps
```

Open the application at:

http://localhost:8080

Test the API:

```powershell
Invoke-RestMethod "http://localhost:8080/api/persons"
```

Stop the production services:

```powershell
docker compose -f .\my-app-phonebook\docker-compose.yml down
```

### Verification

The production API returned the saved Phonebook contacts through Nginx, confirming that requests reached the backend and database successfully.

### Original Application Repository

[Phonebook Full Stack – GitHub](https://github.com/AnetByju456/Phonebook-fullstack)
