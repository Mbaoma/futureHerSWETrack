# Week 2: Starter Application Redesign

## 1. Changes Implemented

I implemented several improvements to enhance its appearance, usability, reliability, and maintainability.

### 1.1. Separation of Styling from Application Logic

The original `App.jsx` component contained inline styles on almost every element, including hardcoded values for fonts, colours, spacing, and container width. The fixed-width layout also made the application less responsive on smaller screens.

I moved the styling from `App.jsx` into a dedicated stylesheet, `client/src/App.css`, and replaced the inline styles with CSS classes using the `className` attribute.

I also introduced CSS custom properties to maintain consistency across colours, fonts, and spacing. To improve responsiveness, I added a media query that transforms the table layout into individual cards on screens narrower than `600px`.

These changes improved code readability, simplified maintenance, and made the application more accessible across different screen sizes.

### 1.2. User Interface Redesign

I redesigned the application using a purple and gold colour scheme to create a more visually appealing and consistent user interface.

I assigned different colours to buttons according to their purpose:

- **Purple:** Add and Save actions.
- **Gold:** Edit actions.
- **Red:** Delete actions.

I retained red for the Delete button because it is commonly associated with destructive actions and helps users distinguish between routine and potentially irreversible operations.

I also improved the typography, spacing, and overall layout to create a cleaner and more consistent user experience.

### 1.3. Input Validation

During my initial exploration, I discovered that the backend accepted invalid input, including empty task titles and unsupported priority values.

To address this issue, I implemented input validation on both the frontend and backend.

On the backend, I introduced validation to:

- Reject empty titles and titles containing only whitespace.
- Reject priority values outside the supported options: `low`, `medium`, and `high`.
- Return appropriate error responses when invalid data is submitted.

On the frontend, I made the task title a required field and introduced additional validation before submitting requests to the API.

These improvements help prevent invalid data from being stored in the database while providing immediate feedback to users.

### 1.4. Error Handling and HTTP Status Codes

I improved error handling across the frontend and backend.

Previously, attempts to update or delete nonexistent tasks could fail without providing meaningful feedback.

I modified the backend to return appropriate HTTP status codes, including:

- `400 Bad Request` for invalid input.
- `404 Not Found` when the requested task does not exist.

On the frontend, I updated the API requests to check the `res.ok` property before processing responses.

I also introduced an error banner to notify users when an operation fails and provide an opportunity to retry the request.

These changes improved the application's reliability and made it easier for users to understand when something goes wrong.

### 1.5. Automated Testing

I introduced automated testing to verify the functionality of both the frontend and backend.

I used the following testing tools:

- **Vitest:** To execute and manage automated tests.
- **Supertest:** To test backend API endpoints.
- **React Testing Library:** To test frontend components and user interactions.

Introducing automated testing allowed me to verify existing functionality and reduce the risk of introducing regressions when making changes to the application.

## 2. AI Tools and Prompts Used

### 2.1. AI Tool

I used **Claude Code (Claude Sonnet 5)** as my AI-assisted software development tool.

I interacted with Claude Code through its command-line interface, which allowed it to examine the repository, modify source files, execute terminal commands, and investigate the application's behaviour.

Unlike a conventional AI chat interface, this approach allowed me to work directly within the development environment.

### 2.2. Prompts Used

#### Prompt 1

> analyze the file 'ASSESSMENT.md'

I used this prompt to understand the Week 1 assessment requirements before exploring or modifying the application.

#### Prompt 2

> create the 'NOTES.md' according to the document 'ASSESSMENT.md'

I used this prompt to guide the initial exploration of the codebase and identify potential areas for improvement.

During this process, I examined the frontend components, backend API endpoints, database implementation, and configuration files. I also used `curl` to investigate the behaviour of the API.

#### Prompt 3

> give 2 ideas for new design: layout, colours, fonts and spacing

I used this prompt to explore alternative design approaches before implementing the redesign.

The AI generated two temporary HTML prototypes:

- A clean and minimal design.
- A bold design with a more distinctive visual identity.

I reviewed both prototypes locally and compared their layouts, colour schemes, typography, and spacing before deciding on a design direction.

#### Prompt 4

> move the inline styles in App.jsx into an App.css file... include the extra improvements listed in NOTES.md... use gold and purple as the theme for the button and maintain red for the delete button

I used this prompt to guide the implementation of the redesign and the technical improvements identified during my Week 1 assessment.

I provided specific instructions regarding the application's colour scheme, styling structure, input validation, error handling, and other identified improvements.

## 3. How I Verified the AI-Generated Code

Rather than assuming that the AI-generated code was correct, I reviewed and tested the changes to ensure that the application behaved as expected.

### 3.1. Backend API Testing

After implementing input validation and error handling, I used `curl` to test the backend API endpoints.

I tested both valid and invalid requests, including:

- Creating a task with an empty title.
- Creating a task with an unsupported priority value.
- Updating a nonexistent task.
- Deleting a nonexistent task.

I verified that invalid requests returned the appropriate HTTP status codes, including `400 Bad Request` and `404 Not Found`.

This allowed me to confirm that the application handled unsuccessful operations correctly, rather than only verifying successful requests.

### 3.2. Manual Frontend Testing

After implementing the user interface changes, I opened the application in a web browser and manually tested its functionality.

I verified that I could:

- Create new tasks.
- Edit existing tasks.
- Mark tasks as completed.
- Delete tasks.
- Filter tasks using the available filter options.

This helped me confirm that the redesign had not negatively affected the application's existing functionality.

### 3.3. Automated Testing

I executed the automated test suite using the following command:

```bash
npm test
```

The test results were as follows:

| Test Suite | Tests | Passed | Failed |
| --- | --- | --- | --- |
| Backend | 8 | 8 | 0 |
| Frontend | 6 | 6 | 0 |
| **Total** | **14** | **14** | **0** |

All 14 tests passed successfully.

Running the automated tests provided additional confidence that the application continued to function correctly after the changes.

### 3.4. Dependency and Security Verification

During the installation of Vitest, npm reported three known security vulnerabilities, including two critical vulnerabilities in a transitive dependency.

Rather than ignoring these warnings or immediately executing the suggested force-upgrade command, I investigated the affected dependencies.

I avoided using:

```bash
npm audit fix --force
```

This command could introduce breaking changes by upgrading dependencies to incompatible major versions.

Instead, I reviewed the available dependency versions and their Node.js compatibility requirements before selecting an appropriate version.

This exercise reinforced my understanding of the importance of dependency management and security verification when introducing third-party libraries into an application.

## 4. One Thing the AI Got Wrong

### Dependency Version Compatibility

While addressing the security vulnerabilities identified during dependency installation, the AI initially selected a dependency version without adequately verifying its compatibility with the project's Node.js environment.

The installation encountered a `BADENGINE` error, indicating a mismatch between the dependency's engine requirements and the Node.js version being used.

I investigated the issue by reviewing the `engines` field of the available dependency versions and comparing their requirements with the project's Node.js environment.

Following this investigation, Vitest version `4.1.12` was selected and configured in the project.

However, selecting a version that works in my local environment does not necessarily guarantee compatibility with every Node.js version supported by the original application. The minimum Node.js requirements of the updated dependencies must also be considered.

### Lesson Learned

This experience demonstrated that AI-generated recommendations can overlook important environmental and compatibility requirements.

I learned that selecting a dependency requires more than identifying its latest or most secure version. I must also consider:

- Compatibility with the project's runtime environment.
- Minimum supported Node.js versions.
- Existing project dependencies.
- Known security vulnerabilities.
- Potential breaking changes.

I also learned the importance of reviewing AI-generated recommendations before applying them and verifying the results through practical testing and official documentation.

## 5. Conclusion

Through this redesign exercise, I improved the application's visual appearance, responsiveness, input validation, error handling, and test coverage.

I also gained practical experience in:

- Separating styling from application logic.
- Designing responsive user interfaces.
- Implementing frontend and backend validation.
- Handling API errors appropriately.
- Writing and executing automated tests.
- Managing software dependencies and security vulnerabilities.
- Reviewing and verifying AI-generated code.

Most importantly, this exercise strengthened my understanding of how to use AI effectively as a software development tool while maintaining responsibility for the quality, security, and correctness of my application.

Rather than relying entirely on AI-generated solutions, I applied independent reasoning, reviewed the implementation, and tested the application to verify the results.