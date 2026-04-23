import cors from "cors";
import "dotenv/config";
import express from "express";
import http from "http";
import { connectDB } from "./config/db.js";

const app = express();
const PORT = process.env.PORT;

connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.get("/", (req, res) => {
  res.send("API Working");
});

const server = http.createServer(app);

server.listen(PORT, () => {
  console.log(`Server listening to ${PORT}`);
});
