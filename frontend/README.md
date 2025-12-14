# Incubytes Sweet Shop - Frontend

This is the frontend client for the Incubytes Sweet Shop application, built with React, Vite, and Tailwind CSS.

## Prerequisites

-   Node.js (v18 or higher recommended)
-   npm (comes with Node.js)

## Setup & Installation

1.  Navigate to the frontend directory:
    ```bash
    cd frontend
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

## Development

To start the development server:

```bash
npm run dev
```

The application will typically run at `http://localhost:5173`.

## Configuration (API URL)

The frontend communicates with a backend API. The base URL for this API is defined in `src/api/api.js`.

### Changing the API Base URL

1.  Open the file `src/api/api.js`.
2.  Locate the `API_BASE_URL` constant at the top of the file.

    ```javascript
    // src/api/api.js
    
    // For local development
    // const API_BASE_URL = 'http://localhost:8000/api';
    
    // For production / deployed backend
    const API_BASE_URL = 'https://project.altechsolution.in/api';
    ```

3.  Uncomment the URL appropriate for your environment (Local vs Production) or add your own custom URL.
4.  Save the file. The changes will take effect immediately in development or upon the next build.

## Building for Production

To create a production-ready build:

```bash
npm run build
```

The output will be in the `dist/` directory.

## Linting

To check for code quality issues:

```bash
npm run lint
```
