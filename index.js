const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();
const chatRoutes = require("./routes/chatRoutes");

const app = express();
const cors = require("cors");


app.use(express.json());
app.use(cors());


mongoose.connect(process.env.MONGO_URL, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log(" MongoDB Connected"))
.catch((err) => console.error(" MongoDB Error:", err));


app.use("/api", chatRoutes);


app.get("/", (req, res) => {
  res.send("AI Chatbot Backend Working");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
