import { FastifyInstance } from "fastify";
import { rotateCompanyApiKey, verifyCompanyWithIdAndApiKey } from "./company.service";
import { verifyApiKey } from "../../middlewares/apikey";

export async function apiKeyRoutes(app: FastifyInstance) {
    app.addHook("preHandler", verifyApiKey);

    // Rotate API Key Endpoint
    app.post("/v1/api-keys/rotate", async (req, reply) => {
        
        const {companyId} = req.body as {companyId: string};

        try {
            // Verify company ID and API key using the service function
            const verified = await verifyCompanyWithIdAndApiKey(companyId, req.headers["x-api-key"] as string);
            if (!verified) {
                return reply.status(403).send({ error: "Forbidden" });
            }
            // Rotate the API key
            const res = await rotateCompanyApiKey(companyId);
            return reply.status(201).send({ apiKey: res.apiKey });
        } catch (err: any) {
            req.log.error({ err }, "api key rotation failed");
            return reply.status(500).send({ error: "Internal Server Error" });
        }
    });
}
