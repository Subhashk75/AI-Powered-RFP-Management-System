import { config } from "./config/env.js";
import { connectDb } from "./config/db.js";
import app from "./src/app.js";

async function start() {
  await connectDb();
  app.listen(config.port, () => {
    console.log(`🚀 Backend running on http://localhost:${config.port}`);
  });
}

start().catch((err) => {
  console.error("Failed to start server", err);
  process.exit(1);
});
