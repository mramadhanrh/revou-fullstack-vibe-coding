import express from "express";
import cors from "cors";
import taskRoutes from "../presentation/routes/taskRoutes";

const app = express();

// CORS
app.use(cors());

// Body parsers — JSON, text, and raw
app.use(express.json());
app.use(express.text());
app.use(express.raw({ type: "application/octet-stream" }));

// Routes
app.use("/api/tasks", taskRoutes);

export default app;
