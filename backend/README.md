# Sweet Shop Management System - Backend

This is the backend for the Sweet Shop Management System, built with Node.js, Express, and MongoDB. It implements a RESTful API with user authentication, sweet inventory management, image uploads, and admin controls.

## Features
- **User Authentication**: Secure Register/Login with JWT.
- **Sweets Management**: Full CRUD operations for sweets (Role-based access).
- **Inventory System**: Real-time stock management (Purchase/Restock).
- **Image Upload**: Upload sweet images to Cloudinary.
- **Search**: Filter sweets by name, category, or price.
- **TDD**: Robust test suite using Jest and Supertest.

## Setup Instructions

### Prerequisites
- Node.js (v14+)
- MongoDB (Running locally or Cloud URI)
- Cloudinary Account (for image uploads)

### Installation
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure Environment Variables:
   Create a `.env` file in the root `backend` folder with the following keys:
   ```env
   PORT=8000
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_secure_jwt_secret
   
   # Cloudinary Configuration
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   ```

### Running the Application
- **Development Mode** (with nodemon):
  ```bash
  npm run dev
  ```
- **Production Mode**:
  ```bash
  npm start
  ```

### Running Tests
This project follows Test-Driven Development (TDD). To run the full test suite:
```bash
npm test
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user (Default role: "user")
- `POST /api/auth/login` - Login and receive JWT

### Sweets Management
- `GET /api/sweets` - List all sweets (Protected)
- `GET /api/sweets/search` - Search/Filter sweets (Protected)
- `GET /api/sweets/:id` - Get details of a single sweet (Protected)
- `POST /api/sweets` - Add a new sweet (Admin only)
- `PUT /api/sweets/:id` - Update a sweet (Admin only)
- `DELETE /api/sweets/:id` - Delete a sweet (Admin only)

### Inventory
- `POST /api/sweets/:id/purchase` - Purchase a sweet (Decrements stock) (Protected)
- `POST /api/sweets/:id/restock` - Restock a sweet (Increments stock) (Admin only)

### Media
- `POST /api/upload` - Upload an image file (Protected)
  - **Body**: `form-data` with key `image` (file)
  - **Returns**: `{ "url": "https://res.cloudinary.com/..." }`

## My AI Usage

### Tools Used
- **Google Gemini (via Antigravity Agent)**

### How I Used Them
- **Writing Tests**: I used the AI assistant to generate comprehensive test cases for all controllers (`auth`, `sweets`, `inventory`, `image`) to ensure high code coverage and adhere to TDD practices.
- **Error Explanation**: I leveraged AI to explain complex error messages during debugging, particularly when setting up the test environment.
- **Fixing and Refactoring**: The AI assisted in fixing logic errors (such as middleware redundancy) and refactoring code (like consolidating routes) to improve maintainability and performance.
