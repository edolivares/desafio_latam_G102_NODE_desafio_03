import express from "express";
import cors from "cors";
import { config } from "./lib/config.js";
import postsRoutes from "./routes/posts.routes.js";

const app = express();
const PORT = config.server.port;

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use("/posts", postsRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
