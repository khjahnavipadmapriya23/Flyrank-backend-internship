# FlyRank Backend Internship – Task API

A RESTful Task Management API built using Node.js and Express.js as part of the FlyRank Backend AI Engineering Internship.

## Technologies Used

- Node.js
- Express.js
- JavaScript
- Swagger UI
- OpenAPI

## Installation and Setup

Clone the repository:

```bash
git clone https://github.com/khjahnavipadmapriya23/Flyrank-backend-internship.git
```

Navigate to the project folder:

```bash
cd Flyrank-backend-internship
```

Install dependencies:

```bash
npm install
```

Start the server:

```bash
npm start
```

The API runs at `http://localhost:3000`.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Get API information |
| GET | `/health` | Check server health |
| GET | `/tasks` | Get all tasks |
| GET | `/tasks/:id` | Get a task by ID |
| POST | `/tasks` | Create a new task |
| PUT | `/tasks/:id` | Update a task |
| DELETE | `/tasks/:id` | Delete a task |

## Example POST Request

Endpoint: `POST /tasks`

```json
{
  "title": "Learn Node.js"
}
```

## Example API Response

Command:

```bash
curl.exe -i http://localhost:3000/health
```

Output:

```http
HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 15
ETag: W/"f-VaSQ4oDUiZblZNAEkkN+sX+q3Sg"
Date: Tue, 08 Dec 2026 17:27:04 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"status":"ok"}
```

## Swagger API Documentation

Interactive API documentation: http://localhost:3000/docs

### API Screenshots

**1. POST – Create a Task**

![POST Create Task](docs/swagger-post.webp.png)

**2. GET – Retrieve a Task**

![GET Retrieve Task](docs/swagger-get.webp.png)

**3. PUT – Update a Task**

![PUT Update Task](docs/swagger-put.webp.png)

**4. DELETE – Delete a Task (404 Example)**

![DELETE Task](docs/swagger-delete.webp.png)

## Note

This project uses an in-memory array to store tasks. Data resets when the server restarts.
