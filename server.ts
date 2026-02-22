import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import Database from "better-sqlite3";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const db = new Database("addtoys.db");

// Initialize database
db.exec(`
  CREATE TABLE IF NOT EXISTS settings (
    key TEXT PRIMARY KEY,
    value TEXT
  );
  CREATE TABLE IF NOT EXISTS modules (
    id TEXT PRIMARY KEY,
    enabled INTEGER DEFAULT 1
  );
`);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/settings", (req, res) => {
    const rows = db.prepare("SELECT * FROM settings").all();
    const settings = rows.reduce((acc: any, row: any) => {
      acc[row.key] = JSON.parse(row.value);
      return acc;
    }, {});
    res.json(settings);
  });

  app.post("/api/settings", (req, res) => {
    const { key, value } = req.body;
    db.prepare("INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)")
      .run(key, JSON.stringify(value));
    res.json({ success: true });
  });

  app.get("/api/modules", (req, res) => {
    const rows = db.prepare("SELECT * FROM modules").all();
    res.json(rows);
  });

  app.post("/api/modules/toggle", (req, res) => {
    const { id, enabled } = req.body;
    db.prepare("INSERT OR REPLACE INTO modules (id, enabled) VALUES (?, ?)")
      .run(id, enabled ? 1 : 0);
    res.json({ success: true });
  });

  // Mock System Info
  app.get("/api/system/info", (req, res) => {
    res.json({
      os: "Linux Mint 21.3 Virginia",
      kernel: "6.5.0-27-generic",
      desktop: "Cinnamon 6.0.4",
      cpu: "Intel Core i7-12700H",
      memory: "32GB DDR5",
      uptime: "4 days, 12 hours"
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`AddToys server running at http://localhost:${PORT}`);
  });
}

startServer();
