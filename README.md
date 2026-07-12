# Job Application Tracker API

A REST API built with Node.js and Express to track job applications. Data stores in a local JSON file. No database required.

## Features

- Create, read, update, and delete job applications
- Filter applications by status using query strings
- Request logging middleware
- Input validation middleware on create and update
- Clean route structure using Express Router

## Tech Stack

- Node.js
- Express
- fs/promises for file storage

## Project Structure
/controllers
applicationController.js
/routes
applicationRoutes.js
/middleware
logger.js
validateApplication.js
/data
applications.json
app.js

## Installation

Clone the repo and install dependencies.
git clone https://github.com/kojobeng954/job-application-tracker-api
cd job-application-tracker-api
npm install 

## Start the server.
npm run dev
Server runs on `http://localhost:5000`.

## Data Model

Each application object holds these fields:

```json
{
    "id": 1,
    "company": "Google",
    "role": "Backend Developer",
    "status": "applied",
    "dateApplied": "2026-07-12",
    "notes": "Referred by a friend"
}
```

Valid status values: applied, interview, offer, rejected

## API Endpoints

### Create an application
POST /applications


Body:
```json
{
    "company": "Google",
    "role": "Backend Developer",
    "status": "applied",
    "dateApplied": "2026-07-12",
    "notes": "Referred by a friend"
}
```

### Get all applications
GET /applications


### Filter by status
GET /applications?status=interview

### Get one application
GET /applications/:id

### Update an application
PUT /applications/:id

Body: same fields as create.

### Delete an application
DELETE /applications/:id

## Validation

Company, role, and status are required fields on create and update. Status must match one of the four valid values. Invalid requests return a 400 error with a message.

## Testing

Test all endpoints using Postman. Import the sample data below to populate the tracker.

## Author

Built by Ernie.