## A Simple RESTful API into this backend

Add a basic CRUD (Create, Read, Update, Delete) API for a "Notes" application into this test project.

Implement endpoints:

- POST /notes to create a new note.

- GET /notes to retrieve all notes.

- GET /notes/:id to retrieve a specific note by ID.

- PUT /notes/:id to update a note.

- DELETE /notes/:id to delete a note.

Use an in-memory data structure (like an array or dictionary) to store the notes (no need for a database).

Result shows on console or in simple page on frontend.

You don’t need to make the project from scratch to do this test. You have to write code into the shared project.

## Implementation Steps

I reuse the existing server under the ./contracts folder and adds the following endpoints with /api prefix,
which separates frontend assets from backend api endpoints:

- POST /notes to create a new note.
- GET /notes to retrieve all notes.
- GET /notes/:id to retrieve a specific note by ID.
- PUT /notes:id to update a note
- DELETE /notes/:id to delete a note.

A note will be a tuple (id, title, content) and we will only supports text-note, no images and videos.

I use crypto.randomUUID() to generate note ID.

I created a proxy via src/setupProxy.js to route api requests to the Node.js backend (Port 3099) to avoid CORS issues.

I found a Service Worker that aggressively intercepted and cached network traffic, which converted POST/PUT/DELETE requests to GET requests.
So, I removed all service worker related code to make our CRUD notes app work.

The goldencity project does not seem to have unit tests, I tested the functionalities myself and also didn't add unit tests for notes to be
consistent with the provided project. However, in a real production project, I would utilize Jest and Supertest to validate the noteController logic, specifically mocking the notesMemoryStore to test edge cases like 404 Not Found and 400 Bad Request.



## Deliverables

1. Source Code
- Updated demo project files.
- Compatible with the existing project (React, Node.js, or your stack).
👉 Upload to your GitHub and submit the repository link
2. Demo Video
- Demo project running locally (npm start or similar).
- Brief voiceover or captions describing key improvements. (Optional)
👉 Upload to Google Drive or Room and submit the link