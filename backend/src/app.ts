import Fastify from "fastify";
import cors from "@fastify/cors";
import rateLimit from "@fastify/rate-limit";
import { env } from "./config/env";
import { registerRoutes } from "./routes";
import { connectMongo, mongoReady } from "./db/mongo";

// Build and configure the Fastify application
export function buildApp() {
  const app = Fastify({
    logger: {
      level: process.env.LOG_LEVEL || "info",
      transport:
        process.env.NODE_ENV === "development"
          ? { target: "pino-pretty", options: { colorize: true } }
          : undefined,
    },
  });

  // Register CORS and rate limiting plugins
  app.register(cors, {
    origin: true,
    credentials: true,
    methods: ["GET", "POST", "OPTIONS"],
  });

  app.register(rateLimit, { max: 1000, timeWindow: "1 minute" });

  app.get("/readyz", async () => ({
    mongo: mongoReady(),
  }));

  // Connect to MongoDB
  connectMongo(env.MONGODB_URI);

  // Register application routes
  app.register(registerRoutes);

  // Global error handler
  app.setErrorHandler((err, _req, reply) => {
    app.log.error({ err }, "Unhandled error");
    reply.status(500).send({ error: "Internal Server Error" });
  });

  return app;
}