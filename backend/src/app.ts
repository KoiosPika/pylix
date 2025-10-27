import Fastify from "fastify";
import cors from "@fastify/cors";
import rateLimit from "@fastify/rate-limit";
import { env } from "./config/env";
import { registerRoutes } from "./routes";
import { connectMongo, mongoReady } from "./db/mongo";

// use connectMongo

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

  app.register(cors, {
    origin: env.ALLOWED_ORIGINS.split(",").map((s) => s.trim()),
    credentials: true,
  });

  app.register(rateLimit, { max: 1000, timeWindow: "1 minute" });

  app.get("/readyz", async () => ({
    mongo: mongoReady(),
  }));

  connectMongo(env.MONGODB_URI);


  app.register(registerRoutes);

  app.setErrorHandler((err, _req, reply) => {
    app.log.error({ err }, "Unhandled error");
    reply.status(500).send({ error: "Internal Server Error" });
  });

  return app;
}