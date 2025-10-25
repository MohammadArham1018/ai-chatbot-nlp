const Message = require("../models/Message");

// Mock AI Reply Function
const fakeAIResponse = (userMessage) => {
  const msg = userMessage.toLowerCase();

  if (msg.includes("hello") || msg.includes("hi")) {
    return "Hello! How can I assist you today?";
  }

  if (msg.includes("reset password")) {
    return "You can reset your password by clicking on 'Forgot Password' on the login screen.";
  }

  if (msg.includes("services") || msg.includes("help")) {
    return "Sure! I can help you with our services, password resets, and general info.";
  }

  if (msg.includes("thanks") || msg.includes("thank you")) {
    return "You're welcome! Let me know if you need anything else.";
  }
    if (msg.includes("contact") || msg.includes("email")) {
    return "You can reach our team at support@example.com.";
  }

    if (msg.includes("support") || msg.includes("help")) {
    return "I'm here to help! You can ask me about services, password issues, pricing, and more.";
  }

 return `I'm a simple chatbot, not a real AI yet. But I can help you with:
- Resetting your password
- Getting service info
- General help

Try asking something like:
- "How do I reset my password?"
- "What services do you offer?"`;
};

const handleChat = async (req, res) => {
  try {
    const userMessage = req.body.message;

    if (!userMessage) {
      return res.status(400).json({ error: "Message is required" });
    }

    const botReply = fakeAIResponse(userMessage);

    await Message.create({ sender: "user", message: userMessage });
    await Message.create({ sender: "bot", message: botReply });

    res.json({ reply: botReply });
  } catch (error) {
    console.error("Chat error:", error);
    res.status(500).json({ error: "Something went wrong on the server." });
  }
};

const getChatHistory = async (req, res) => {
  try {
    const messages = await Message.find().sort({ timestamp: 1 });
    res.json(messages);
  } catch (error) {
    console.error("Error fetching chat history:", error);
    res.status(500).json({ error: "Failed to fetch chat history." });
  }
};

module.exports = { handleChat,
    getChatHistory
 };
