import { FastifyInstance } from "fastify";
import { z } from "zod";
import { airdropIfNeeded } from "../../solana/signer";
import { createMintOnSolana, createATAIfMissing, mintTo } from "../../solana/token";
import { getMint as splGetMint } from "@solana/spl-token";
import { Keypair, PublicKey } from "@solana/web3.js";
import { verifyApiKey } from "../../middlewares/apikey";
import { getConnection } from "../../solana/client";
import bs58 from "bs58";

// Solana Routes
export async function solanaRoutes(app: FastifyInstance) {
    app.addHook("preHandler", verifyApiKey);

    // Get Burner Address Endpoint
    app.post("/v1/solana/get-burner-address", async (req, reply) => {
        try {
            const burner = Keypair.generate();
            if (!burner.publicKey) {
                return reply.status(500).send({ error: "SOLANA_BURNER_ADDRESS is not configured" });
            }

            console.log("Generated burner address: ", burner.publicKey.toBase58());
            return reply.send({ burnerAddress: burner.publicKey });
        } catch (err: any) {
            req.log.error({ err }, "get-burner-address route failed");
            return reply.status(500).send({ error: "Internal Server Error", detail: err?.message || String(err) });
        }
    });

    // Mint Tokens Endpoint
    app.post("/v1/solana/mints", async (req, reply) => {
        const Body = z.object({
            decimals: z.number().int().min(0).max(9).default(9),
            recipient: z.string().transform((s) => s.trim()),
            amount: z.string().regex(/^\d+$/).default("1000000000"),
            metadata: z.object({
                name: z.string().min(1),
                symbol: z.string().regex(/^[A-Z0-9]{2,10}$/),
                uri: z.string().url()
            }).optional()
        });

        const parsed = Body.safeParse(req.body);
        if (!parsed.success) {
            return reply.status(400).send({ error: "Invalid body", details: parsed.error.flatten() });
        }

        try {
            // 1) Airdrop if needed
            await airdropIfNeeded();

            // 2) Create mint
            const { mint } = await createMintOnSolana({ decimals: parsed.data.decimals });

            // 3) Ensure recipient ATA
            const recipientStr = bs58.decode(parsed.data.recipient);
            const owner = new PublicKey(recipientStr);
            const ata = await createATAIfMissing(owner, mint);

            // 4) Mint tokens
            const amount = BigInt(parsed.data.amount);
            const sigMint = await mintTo({ mint, destination: ata, amount });

            // 5) Fetch mint info
            const conn = getConnection();

            // Get mint info from spl-token
            const mintInfo = await splGetMint(conn, mint, "confirmed");

            // construct response
            const resp = {
                mint: mint.toBase58(),
                ata: ata.toBase58(),
                txSigMint: sigMint,
                authorities_mint: mintInfo.mintAuthority ? mintInfo.mintAuthority.toBase58() : null,
                authorities_freeze: mintInfo.freezeAuthority ? mintInfo.freezeAuthority.toBase58() : null,
            }

            req.log.info({ resp }, "responding");
            return reply.status(201).send(resp);

        } catch (err: any) {
            req.log.error({ err }, "solana mint route failed");
            return reply.status(500).send({ error: "Internal Server Error", detail: err?.message || String(err) });
        }
    });
}