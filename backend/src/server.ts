import 'dotenv/config';
import { env } from "./config/env";
import { buildApp } from "./app";

const app = buildApp();

app.listen({ port: env.PORT, host: "0.0.0.0" })
  .then(() => {
    console.log(`Pylix API running at http://localhost:${env.PORT}`);
  })
  .catch((err) => {
    console.error("Failed to start server:", err);
    process.exit(1);
  });