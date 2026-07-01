import express from "express";
import { createServer } from "http";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const server = createServer(app);

  // Serve static files from dist/public in production
  const staticPath =
    process.env.NODE_ENV === "production"
      ? path.resolve(__dirname, "public")
      : path.resolve(__dirname, "..", "dist", "public");

  console.log(`[DEBUG] NODE_ENV=${process.env.NODE_ENV}`);
  console.log(`[DEBUG] __dirname=${__dirname}`);
  console.log(`[DEBUG] staticPath=${staticPath}`);

  app.use(express.static(staticPath));

  // Health check endpoint
  app.get("/health", (_req, res) => {
    res.json({ status: "ok" });
  });

  // Handle client-side routing - serve index.html for all routes
  app.get("*", (_req, res) => {
    res.sendFile(path.join(staticPath, "index.html"), (err) => {
      if (err) {
        console.error(`[ERROR] Failed to serve index.html:`, err);
        res.status(500).send("Internal Server Error");
      }
    });
  });

  const port = process.env.PORT || 3000;

  server.listen(port, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${port}/`);
  });

  server.on("error", (err) => {
    console.error("[ERROR] Server error:", err);
    process.exit(1);
  });
}

startServer().catch((err) => {
  console.error("[FATAL] Failed to start server:", err);
  process.exit(1);
});

