# AI Chatbot with NLP (Mock Version)

- This is a simple AI chatbot.
- It is designed to interact with users in a conversational way using mock NLP logic (no external AI APIs).
- The chatbot handles user queries, generates responses, and stores the full chat history in MongoDB.

## Features

- Accepts user messages via POST request
- Responds with keyword-based intelligent replies
- Stores both user and bot messages in MongoDB
- Fetches full chat history via GET request
- Clean, responsive React frontend with Tailwind CSS
- Backend built using Node.js, Express.js, and MongoDB

## Technologies Used

- Backend: Node.js, Express.js, MongoDB, Mongoose
- Frontend: React.js, Tailwind CSS, Axios
- Tools: Postman, VS Code

## API Endpoints

### POST /api/chat
Send a user message and get a chatbot reply.

**Request Body (JSON):**
{
  "message": "How do I reset my password?"
}

**Response (JSON):**
{
  "reply": "You can reset your password by clicking on 'Forgot Password' on the login screen."
}

### GET /api/chat
Fetches the full chat history in order.

**Response (Array):**
[
  {
    "sender": "user",
    "message": "Hi"
  },
  {
    "sender": "bot",
    "message": "Hello! How can I assist you today?"
  }
]

## How to Run

### 1. Backend Setup

- Install dependencies: `npm install`
- Add a `.env` file with:

## PORT=5000
## MONGO_URL=your_mongo_uri_here

- Start the server: 
  node index.js


### 2. Frontend Setup

- Navigate to the frontend folder (React project)
- Install dependencies: `npm install`
- Start the frontend:  
  npm start


Make sure the backend is running at `http://localhost:5000`

## Notes

- The chatbot is currently using mock responses based on keywords
- No external AI service is used (like OpenAI) to avoid quota or billing issues
- Fully suitable for frontend demo 



