import "dotenv/config";
import app from "./app.js";
import { connectDB } from "./config/db.js";

const PORT = process.env.PORT || 5000;

try {
  await connectDB();
  const server = app.listen(PORT, () => {
    console.log(`LUNARO API running on http://localhost:${PORT}`);
  });
  // keep idle connections open longer than any proxy in front of the server
  server.keepAliveTimeout = 65_000;
  server.headersTimeout = 66_000;
} catch (err) {
  console.error("Failed to start server:", err.message);
  process.exit(1);
}
