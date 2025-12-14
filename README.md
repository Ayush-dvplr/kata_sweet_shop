# 🍭 Incubytes Sweet Shop Management System

Welcome to the **Incubytes Sweet Shop**, a modern, full-stack application for managing a delightful inventory of sweets! 🍬✨

This project demonstrates a complete e-commerce style dashboard with role-based access control (Admin & User), utilizing a robust tech stack and AI-assisted development.

---

## 🚀 Live Demo

-   **Frontend (Netlify):** [https://aikatasweetshop.netlify.app/](https://aikatasweetshop.netlify.app/)
-   **Backend API:** [https://project.altechsolution.in/api](https://project.altechsolution.in/api)

---

## 🛠️ Tech Stack

**Frontend:**
*   ⚛️ **React.js** (Vite)
*   🎨 **Tailwind CSS** (Styling)
*   🍞 **React Hot Toast** (Notifications)
*   🔌 **Axios** (API Requests)

**Backend:**
*   🟢 **Node.js** & **Express.js**
*   🍃 **MongoDB** (Database)
*   ☁️ **Cloudinary** (Image Storage)
*   🔐 **JWT** (Authentication)

**Tools & DevOps:**
*   🤖 **AI Assistance** (Gemini/DeepMind) - Used for generating tests, fixing bugs, writing documentation, and more.
*   🚀 **Netlify** (Frontend Hosting)
*   🌐 **cPanel/Namecheap** (Backend Hosting)

---

## 🔑 Demo Credentials

Use these credentials to explore the application:

### 👑 Admin Access
*   **Email:** `admin@sweet.com`
*   **Password:** `admin`
*   **Features:** Add/Edit/Delete sweets, Restock inventory, View full dashboard.

### 👤 User Access
*   **Email:** `user@sweet.com`
*   **Password:** `user`
*   **Features:** Browse sweets, Search & Filter, Purchase items.

---

## 📸 Screenshots

### 🔐 Login Page
![Login Page](https://res.cloudinary.com/dzsk0wc0g/image/upload/v1765710246/Screenshot_2025-12-14_163141_w1svp5.png)

### 🏠 Admin Home Page
![Admin Home](https://res.cloudinary.com/dzsk0wc0g/image/upload/v1765710247/Screenshot_2025-12-14_163237_uunpxi.png)

### ⚙️ Admin Panel (Manage Sweets)
![Admin Panel](https://res.cloudinary.com/dzsk0wc0g/image/upload/v1765710246/Screenshot_2025-12-14_163245_zgntyw.png)

### 🛍️ User Home Page
![User Home](https://res.cloudinary.com/dzsk0wc0g/image/upload/v1765710246/Screenshot_2025-12-14_163309_g8uihj.png)

---

## 🤖 Built with AI

This project leverages **Artificial Intelligence** to accelerate development:
*   ✅ **Auto-generating Tests:** Ensuring robustness with Jest.
*   🐛 **Bug Fixing:** Rapid identification and resolution of Code & UI issues.
*   📝 **Documentation:** Automated generation of Markdown docs (like this one!).
*   ⚡ **Refactoring:** Optimizing code structure and cleaning up unused files.

---

## 🏃‍♂️ How to Run Locally

1.  **Clone the repository:**
    ```bash
    git clone <your-repo-url>
    ```

2.  **Backend Setup:**
    ```bash
    cd backend
    npm install
    # Create .env file with MONGODB_URI, JWT_SECRET, CLOUDINARY credentials
    npm run dev
    ```

3.  **Frontend Setup:**
    ```bash
    cd frontend
    npm install
    # Update src/api/api.js to point to http://localhost:8000/api
    npm run dev
    ```

Enjoy your sweet experience! 🍩🍰
