import express from "express";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

// IMPORTANT: port define karna zaroori hai
const port = process.env.PORT || 5000;

// Dummy route
app.get("/", (req, res) => {
  res.send("Server is running fine!");
});

// Start server
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
