import "dotenv/config";
import express from "express";
import db from "./db/db.config.js";
import mainRoutes from "./src/api/main.routes.js";
import { errorHandler } from "./src/middleware/error_handler.js";
import cors from "cors";

const app = express();

app.use(cors({}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api", mainRoutes);
app.use(errorHandler);

const PORT = process.env.PORT || 3888;

async function startServer() {
  try {
    // Test PostgreSQL connection
    await db.query("SELECT 1");

    console.log("Supabase PostgreSQL connected successfully!");

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Error starting server:", error.message);
    process.exit(1);
  }
}

startServer();
