const express = require("express");
const env = require("./config/env");
const pool = require("./db/pool");
const itemRoutes = require("./routes/item.routes");

const app = express();

app.use(express.json());
app.use("/items", itemRoutes);

app.get("/health", (req, res) => {
  res.json({
    message: "API is running",
    environment: env.nodeEnv,
  });
});

async function startServer() {
  try {
    await pool.query("SELECT 1");

    await pool.query(`
      CREATE TABLE IF NOT EXISTS items (
        id SERIAL PRIMARY KEY,
        name TEXT NOT NULL
      );
    `);

    app.listen(env.port, () => {
      console.log(`Server running on port ${env.port} (${env.nodeEnv})`);
    });
  } catch (error) {
    console.error("Failed to start server:", error.message);
    process.exit(1);
  }
}

startServer();
