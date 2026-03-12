# oddball-code-challenge-repo-1773343029717-sampson-senior-front-end-dev

# Coding Challenge

## Problem Description
Bryce, this challenge is designed for a **senior front end dev** position and is calibrated at a **senior level**. You will complete a small full-stack exercise centered on mobile-first front-end integration using React Native. The goal is to connect a React Native client to a lightweight backend that is already containerized with Docker and exposes basic authentication endpoints.

This challenge is intentionally scoped to be completable in **90 minutes**. The backend starter is provided and runs in Docker with a lightweight SQLite database. Your primary task is to build the React Native front end that authenticates against the backend and displays authenticated user state cleanly.

The exercise is tailored toward a senior front-end/mobile engineer by focusing on practical integration, architecture decisions, API handling, state management, and clear UX around authentication.

## Requirements
1. Review and run the provided backend in Docker.
2. Build a React Native app that can:
   - Accept a username and password
   - Call the backend login endpoint using Basic Auth
   - Handle success and failure states gracefully
   - Store authenticated session state in memory for the app session
   - Display the authenticated user's information after login
   - Allow the user to log out
3. Implement clean UI state handling for:
   - Loading
   - Authentication errors
   - Authenticated state
   - Logged-out state
4. Keep the solution focused and production-minded:
   - Clear component structure
   - Reusable API/auth utilities
   - Reasonable error handling
   - Readable code and naming
5. Do not add unnecessary features beyond the scope.

## Technical Specifications
### Provided Starter Files
The following starter files are included and should be used as the foundation:
- `backend/package.json`
- `backend/server.js`
- `backend/Dockerfile`
- `backend/docker-compose.yml`
- `frontend/package.json`

### Backend
- Runtime: Node.js
- Framework: Express
- Auth: HTTP Basic Auth
- Database: SQLite
- Containerization: Docker + Docker Compose
- Default backend port: `3001`

### Backend Endpoints
- `GET /health`
  - Returns service health status
- `POST /auth/login`
  - Requires Basic Auth header
  - On success returns user payload
  - On failure returns `401`

### Seeded Credentials
Use the following seeded account for testing:
- Username: `bryce`
- Password: `frontend123`

### Frontend Expectations
Use React Native for the client implementation. You may choose a simple structure, but the app should include:
- A login screen/form
- API integration for Basic Auth
- Authenticated view showing returned user details
- Logout action

You may use TypeScript or JavaScript for the React Native implementation. Keep dependencies minimal and relevant to a senior front-end/mobile workflow.

### Timebox
Please keep your work within **90 minutes**.

## Evaluation Criteria
Your submission will be evaluated on:
1. **Correctness**
   - Can the app authenticate successfully against the provided backend?
   - Are success and failure states handled correctly?
2. **Front-end architecture**
   - Is the code organized in a way appropriate for a senior React Native engineer?
   - Are concerns reasonably separated?
3. **Code quality**
   - Readability
   - Maintainability
   - Naming and structure
4. **User experience**
   - Clear login flow
   - Helpful error states
   - Sensible loading behavior
5. **Pragmatism**
   - Appropriate scope for the timebox
   - Good tradeoff decisions

## Submission Instructions
1. Complete the React Native front end using the provided backend starter.
2. Include a short note with:
   - How to run the frontend
   - Any assumptions made
   - What you would improve with more time
3. Submit your completed project as a zip file or repository.
4. Ensure the backend can be started with Docker Compose from the provided backend files.
5. Ensure your frontend clearly documents where the backend base URL is configured.
