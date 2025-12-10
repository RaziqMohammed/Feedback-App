# Feedback Collection App

Welcome to the Feedback Collection App! This is a modern React application built with Vite that allows users to submit feedback and view real-time statistics. It showcases core React concepts like hooks, custom hooks, and memoization in a practical scenario.

## 🚀 Setup Steps

Before you begin, ensure you have **Node.js** installed on your machine.

1.  **Open the project folder** in your terminal.
2.  **Install dependencies**:
    ```bash
    npm install
    ```
    This will install React, Vite, and json-server.

## 🏃‍♂️ How to Run

To run this app fully, you need two terminals open: one for the "Backend" (mock API) and one for the "Frontend" (React app).

### 1. Start the Backend (Mock API)
In your first terminal window, run:
```bash
npx json-server --watch db.json --port 4000
```
*   **What this does**: It starts a local server at `http://localhost:4000`.
*   **Data**: It watches `db.json` so any feedback you submit is actually saved to this file!

### 2. Start the Frontend (The App)
In your second terminal window, run:
```bash
npm run dev
```
*   **What this does**: It starts the Vite development server.
*   **Access**: Open the URL shown in the terminal (usually `http://localhost:5173`) to use the app.

---

## 🧠 Code Walkthrough & React Concepts

Here is a breakdown of where and why we used specific React features in this project:

### 🎣 Custom Hooks (`src/hooks/useFeedback.js`)
We created a custom hook called `useFeedback` to keep our main components clean and focused on UI.
*   **Where**: `src/hooks/useFeedback.js`
*   **Why**: Instead of cluttering `App.jsx` with fetch calls, we moved all the logic for **fetching data**, **handling loading states**, and **posting new feedback** into this one file. It returns everything we need (`feedback` list, `addFeedback` function, `loading`, etc.) so any component can easy use it.

### 💾 Data Fetching & Side Effects (`useEffect`)
*   **Where**: Inside `src/hooks/useFeedback.js`
*   **Why**: We use `useEffect` to trigger the initial data fetch when the app first loads. It's the perfect tool for "side effects" like talking to an API properly when a component mounts.

### ⚡ Optimization (`useMemo`)
*   **Where**: `src/App.jsx` (calculating `stats`)
*   **Why**: We use `useMemo` to verify that we don't re-calculate the **Average Rating** and **Total Reviews** on every single render. React will "remember" (memoize) these numbers and only re-calculate them if the `feedback` list actually changes. This makes the app more efficient!

### 📝 State Management (`useState`)
*   **Where**: Everywhere! (`FeedbackForm.jsx`, `useFeedback.js`)
*   **Why**:
    *   In **Forms**: To track what the user is typing (Name, Email, Rating).
    *   In **Hooks**: To keep track of the list of feedback, whether we are currently "loading", or if there was an "error".

---

## ✨ Features
*   **Premium UI**: Glassmorphism design with responsive gradients.
*   **Real-time Stats**: Instantly updates average ratings as you submit.
*   **Persistance**: Your reviews are saved to `db.json`, so they are still there when you refresh!
