const express = require("express");
const router = express.Router();
const { handleChat,getChatHistory } = require("../controllers/chatController");

router.post("/chat", handleChat);
router.get("/chat", getChatHistory);

module.exports = router;
