# Survey Application

A full-stack MERN (MongoDB, Express, React, Node.js) application for creating and managing surveys. Users can register, create custom surveys with various question types, share them, and view analytics on the responses.

## Features

- **User Authentication**: Secure registration and login using JWT.
- **Create Surveys**: Dynamic form builder supporting Multiple Choice and Short Answer questions.
- **Take Surveys**: Interactive interface for users to submit responses.
- **Analytics Dashboard**: Visual breakdown of survey results using generic charts.
- **Responsive Design**: Built with React Bootstrap for a mobile-friendly experience.

## Tech Stack

- **Frontend**: React (Vite), React Bootstrap, Chart.js, Axios
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose)
- **Authentication**: JWT (JSON Web Tokens), Bcryptjs

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB installed locally or a MongoDB Atlas connection string

### Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/yourusername/survey-app.git
    cd survey-app
    ```

2.  **Backend Setup**:
    ```bash
    cd server
    npm install
    ```
    Create a `.env` file in the `server` directory:
    ```env
    PORT=5000
    MONGODB_URI=mongodb://localhost:27017/survey-app
    JWT_SECRET=your_jwt_secret_key
    ```
    Start the server:
    ```bash
    npm start
    ```

3.  **Frontend Setup**:
    ```bash
    cd ../client
    npm install
    npm run dev
    ```

4.  Open your browser and navigate to `http://localhost:5173`.

## Deployment

Refer to the deployment guides for Render (Backend) and Vercel (Frontend).

## License

This project is licensed under the MIT License.
