# Week 1 Assessment: Starter Application Exploration

## 1. Application Overview

The Task Tracker is a simple full-stack web application that allows users to create, manage, and track their tasks.

The application is built using the following technologies:

- **React:** the user interface and manages interactions between users and the application.
- **Vite:** the frontend development environment.
- **Node.js and Express:** the backend API and handle requests from the frontend.
- **SQLite (sql.js):** Stores and manages task data.

The frontend communicates with the backend through REST API endpoints. The backend processes these requests, interacts with the database, and returns the appropriate responses to the frontend.

Running the `npm run dev` command starts both the frontend and backend development servers.

- The backend API runs on port `4000`.
- The Vite frontend development server runs on port `5173`.
- Vite forwards requests made to `/api` to the backend server.

## 2. Areas for Improvement

I identified the following areas for improvement while looking through the starter application.

### 2.1. Input Validation

**Existing Issue**

The API endpoints defined in `server/server.js` accept user input directly from the request body without performing sufficient validation.

As a result, users can potentially create tasks with empty titles, invalid priority values, or missing information.

The frontend form in `client/src/App.jsx` also lacks adequate validation, allowing users to submit tasks without providing a title.

**Proposed Improvement**

Introduce input validation on both the frontend and backend.

The application should:

- Reject empty task titles.
- Restrict priority values to `low`, `medium`, and `high`.
- Validate the format of supplied due dates.
- Display clear validation messages when invalid information is provided.
- Return an appropriate HTTP status code when a request contains invalid data.

Backend validation is particularly important because users can interact with the API directly without going through the frontend.

**Expected Benefit**

Input validation would improve data integrity, prevent invalid information from being stored in the database, and provide a better user experience.

### 2.2. Error Handling

**Existing Issue**

The application does not adequately handle unsuccessful operations.

For example, attempting to update or delete a task that does not exist may produce an unexpected response rather than an appropriate error message.

Additionally, the frontend does not properly handle failed API requests. If the backend becomes unavailable, users may receive no indication that an operation has failed.

**Proposed Improvement**

Implement consistent error handling across the frontend and backend.

The backend should return appropriate HTTP status codes, such as:

- `201 Created` when a task is successfully created.
- `400 Bad Request` when invalid information is provided.
- `404 Not Found` when a requested task does not exist.
- `500 Internal Server Error` when an unexpected server error occurs.

The frontend should handle failed API requests and display meaningful error messages to users. Loading indicators could also be introduced to provide feedback while requests are being processed.

**Expected Benefit**

Proper error handling would improve application reliability, simplify troubleshooting, and help users understand when and why an operation has failed.

### 2.3. Automated Testing

**Existing Issue**

The original starter application does not include automated tests to verify the functionality of its API endpoints or frontend components.

Without automated tests, developers must manually verify that existing features continue to work whenever changes are introduced.

**Proposed Improvement**

Introduce automated tests for both the frontend and backend.

Backend tests should cover:

- Retrieving existing tasks.
- Creating new tasks.
- Updating existing tasks.
- Deleting tasks.
- Handling invalid input and requests for nonexistent tasks.

Frontend tests should verify that users can successfully create, complete, and delete tasks through the user interface.

Tools such as Supertest and React Testing Library could be used to implement these tests.

**Expected Benefit**

Automated testing would help identify defects early, reduce the risk of introducing regressions, and increase confidence when modifying the application.

### 2.4. Styling and Responsiveness

**Existing Issue**

The original frontend component contains inline styles within `App.jsx`.

This approach mixes presentation logic with application logic, making the code more difficult to read and maintain.

The application also uses fixed-width layouts, which may cause content to overflow on smaller screens, particularly mobile devices.

**Proposed Improvement**

Move styling into a dedicated CSS stylesheet or CSS module.

The application should also:

- Use reusable CSS classes.
- Adopt flexible layouts instead of fixed-width containers.
- Maintain consistent colours, typography, and spacing.
- Use media queries where necessary to support different screen sizes.

**Expected Benefit**

Separating styling from application logic would improve code readability and maintainability.

Introducing responsive design would also improve the user experience across mobile phones, tablets, and desktop computers.

## 3. AI Tools and Prompts Used

### AI Tool

**Claude Code**

Claude Code was used as an AI-assisted coding tool through the command-line interface. It had access to the repository, allowing it to examine source files, execute commands, and investigate the application's behaviour.

### Prompts Used

#### Prompt 1

> Analyze the file 'ASSESSMENT.md'

**Purpose:**

This prompt was used to understand the assessment requirements before beginning the exploration of the application's source code.

#### Prompt 2

> Create the 'NOTES.md' according to the document 'ASSESSMENT.md'

**Purpose:**

This prompt was used to guide the exploration of the codebase and document findings in accordance with the assessment requirements.

During the exploration, the AI examined several files, including:

- `server/server.js`
- `server/db.js`
- `client/src/App.jsx`
- `client/vite.config.js`
- The application's `package.json` files.

The application was also started using `npm run dev`, and API requests were made using `curl` to investigate its behaviour.

This approach helped verify observations against the running application rather than relying solely on explanations generated from the source code.

## 4. Verification of AI Responses

### Incorrect AI Observation: Potential SQL Injection Vulnerability

During the initial exploration of the codebase, the AI identified a potential SQL injection vulnerability in the database implementation.

This observation was based on how SQL queries were written and how user-provided values were passed from the API to the database.

However, further investigation revealed that this assessment was incorrect for the queries examined.

### How the Issue Was Identified

A closer examination of `server/db.js` revealed that the database helper functions, `run()` and `all()`, use parameterised SQL queries.

These functions pass user-provided values separately from the SQL query through the following methods:

- `stmt.bind(params)`
- `db.run(sql, params)`

Parameterised queries ensure that user input is treated as data rather than executable SQL instructions.

Therefore, the presence of user-provided values in these queries does not, by itself, indicate an SQL injection vulnerability.

### How the Observation Was Verified

To investigate the behaviour further, a POST request containing SQL-like text was sent to the task creation endpoint on the local development server.

```bash
curl -X POST http://localhost:4000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "SQL injection test '\'' OR 1=1; --", "priority": "low", "due_date": ""}'
```

The application stored the submitted title as ordinary text rather than interpreting it as an SQL instruction.

This behaviour was consistent with the use of parameterised queries identified in the database implementation.

Although this test does not establish that the entire application is free from SQL injection vulnerabilities, it provides supporting evidence that user input is handled safely in the query examined.

### Lesson Learned

AI-generated assessments should not automatically be accepted as accurate.

In this instance, the AI identified a potential security vulnerability based on an initial reading of the source code without fully examining how the database helper functions handled user input.

Reviewing the underlying implementation and testing the application's behaviour provided a more accurate understanding of the issue.

This highlights the importance of verifying AI-generated recommendations through source code analysis, documentation, and practical testing.

## 5. Conclusion

Exploring the starter application provided an understanding of how the frontend, backend, and database interact within a full-stack web application.

The exercise also helped identify opportunities to improve application reliability, usability, security, and maintainability.

More importantly, it demonstrated the value of using AI as a tool to support software development while applying independent reasoning, critical thinking, and practical verification.
