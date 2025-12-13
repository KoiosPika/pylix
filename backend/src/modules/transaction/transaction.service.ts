import { Connection, Keypair, PublicKey, Transaction, sendAndConfirmTransaction } from "@solana/web3.js";
import {
    getAssociatedTokenAddress,
    createAssociatedTokenAccountInstruction,
    createTransferCheckedInstruction,
    createMintToCheckedInstruction,
    getMint as splGetMint
} from "@solana/spl-token";
import bs58 from "bs58";
import Coin from "../coin/coin.model";
import TransactionModel from "./transaction.model";

interface SendRequest {
    coinId: string;
    companyId: string;
    userWallet: string;
    amount: string;
    idempotencyKey: string;
}

// Convert amount string to base units
function toBaseUnits(amountStr: string, decimals: number): bigint {
  if (!/^\d+$/.test(amountStr)) throw { statusCode: 400, message: "Amount must be an integer string" };
  return BigInt(amountStr) * (10n ** BigInt(decimals));
}

// Get Solana connection
function getConnection() {
    const url = process.env.SOLANA_RPC_URL;

    if (!url) {
        throw new Error("Missing SOLANA_RPC_URL env var");
    }

    return new Connection(url, "confirmed");
}

// Load platform signer
function loadSigner() {
    const signerSecret = process.env.PLATFORM_SIGNER_SECRET;

    if (!signerSecret) {
        throw new Error("Missing SOLANA_SIGNER");
    }

    try {
        const arr = JSON.parse(signerSecret);

        if (Array.isArray(arr)) {
            const resp = Keypair.fromSecretKey(Uint8Array.from(arr));
            return resp;
        }
    } catch (error) {
        try {
            const resp = Keypair.fromSecretKey(bs58.decode(signerSecret));
            return resp;
        } catch (error) {
            throw new Error("Invalid SOLANA_SIGNER");
        }
    }
}

// Ensure Associated Token Account exists
async function ensureAta(conn: Connection, payer: PublicKey, owner: PublicKey, mint: PublicKey) {
    const ata = await getAssociatedTokenAddress(mint, owner);
    const info = await conn.getAccountInfo(ata);
    const instructions = [];

    if (!info) {
        instructions.push(createAssociatedTokenAccountInstruction(payer, ata, owner, mint));
    }

    return { ata, instructions };
}

// Fetch coin details
async function fetchCoin(coinId: string) {
    const coin = await Coin.findById(coinId).lean();
    if (!coin) {
        throw { statusCode: 404, message: "Coin not found" };
    }

    if (coin.mintAddress == null || typeof coin.decimals !== "number") {
        throw { statusCode: 400, message: "Coin not configured" };
    }

    return coin;
}

// Record transaction in database
async function recordTransaction({ Coin, userWallet, amount, idempotencyKey, sig }: any) {
    const transaction = await TransactionModel.create({
        CompanyId: Coin.companyId,
        CoinId: Coin._id,
        userWallet: userWallet,
        amount: amount,
        signature: sig,
        idempotencyKey: idempotencyKey,
    })

    return transaction;
}

// Transfer tokens now
export async function transferNow(req: SendRequest) {
    const { coinId, userWallet, amount, idempotencyKey } = req;

    const dupe = await TransactionModel.findOne({ CompanyId: req.companyId, idempotencyKey }).lean();

    if (dupe) {
        return { ok: true, signature: dupe.signature };
    }

    const conn = getConnection();
    const signer = loadSigner();

    if (!signer) {
        throw { statusCode: 500, message: "Server misconfigured" };
    }

    const coin = await fetchCoin(coinId);
    const mint = new PublicKey(coin.mintAddress || "");
    const decimals = coin.decimals;

    const treasuryOwner = new PublicKey(coin.treasuryPubkey || "");
    const userWalletToPubkey = new PublicKey(userWallet);

    const { ata: fromAta } = await ensureAta(conn, signer.publicKey, treasuryOwner, mint);
    const { ata: toAta, instructions: toAtaInstructions } = await ensureAta(conn, signer.publicKey, userWalletToPubkey, mint);

    const instructions = []

    if (toAtaInstructions.length > 0) {
        instructions.push(toAtaInstructions);
    }

    const amountToNumber = Number(amount);

    if (isNaN(amountToNumber) || amountToNumber <= 0) {
        throw { statusCode: 400, message: "Invalid amount" };
    }

    instructions.push(
        createTransferCheckedInstruction(
            fromAta,
            mint,
            toAta,
            treasuryOwner,
            amountToNumber * (10 ** decimals),
            decimals
        )
    );

    const tx = new Transaction().add(...instructions.flat());

    tx.feePayer = signer.publicKey;
    tx.recentBlockhash = (await conn.getLatestBlockhash()).blockhash;

    let sig: string;

    try {
        sig = await sendAndConfirmTransaction(conn, tx, [signer]);

        await recordTransaction({ Coin: coin, userWallet, amount, idempotencyKey, sig });

        return { ok: true, signature: sig };
    } catch (error: any) {
        await recordTransaction({
            Coin: coin, userWallet, amount, idempotencyKey, sig: error?.message || "failed"
        })
        throw error;
    }
}

// Mint tokens now
export async function mintNow(req: SendRequest) {
    const { coinId, userWallet, amount, idempotencyKey } = req;

    const dupe = await TransactionModel.findOne({ CompanyId: req.companyId, idempotencyKey }).lean();

    if (dupe) {
        return { ok: true, signature: dupe.signature };
    }

    const conn = getConnection();
    const signer = loadSigner();

    if (!signer) {
        throw { statusCode: 500, message: "Server misconfigured" };
    }

    const coin = await fetchCoin(coinId);
    const mint = new PublicKey(coin.mintAddress || "");
    const decimals = coin.decimals;

    const mintInfo = await splGetMint(conn, mint, "confirmed");

    if (!mintInfo.mintAuthority) {
        throw { statusCode: 400, message: "Mint authority is null (locked); cannot mint" };
    }

    if (!mintInfo.mintAuthority.equals(signer.publicKey)) {
        throw {
            statusCode: 403,
            message: `Not current mint authority. On-chain=${mintInfo.mintAuthority.toBase58()} platform=${signer.publicKey.toBase58()}`
        };
    }

    const userWalletToPubkey = new PublicKey(userWallet);

    const { ata: toAta, instructions: toAtaInstructions } = await ensureAta(conn, signer.publicKey, userWalletToPubkey, mint);
    const amountToNumber = Number(amount);

    const baseUnits = toBaseUnits(amount, decimals);

    if (isNaN(amountToNumber) || amountToNumber <= 0) {
        throw { statusCode: 400, message: "Invalid amount" };
    }

    const instructions = [];

    if (toAtaInstructions.length > 0) {
        instructions.push(toAtaInstructions);
    }

    instructions.push(
        createMintToCheckedInstruction(
            mint,
            toAta,
            signer.publicKey,
            amountToNumber * (10 ** decimals),
            decimals
        )
    );

    const tx = new Transaction().add(...instructions.flat());

    tx.feePayer = signer.publicKey;
    tx.recentBlockhash = (await conn.getLatestBlockhash()).blockhash;

    let sig: string;

    try {
        sig = await sendAndConfirmTransaction(conn, tx, [signer]);

        // await recordTransaction({ Coin: coin, userWallet, amount, idempotencyKey, sig });

        const currentInitialSupply = coin.initialSupply || "0";
        const newInitialSupply = Number(amount) + Number(currentInitialSupply);
        await Coin.findByIdAndUpdate(coinId, { initialSupply: newInitialSupply });

        return { ok: true, signature: sig };
    } catch (error: any) {
        await recordTransaction({
            Coin: coin, userWallet, amount, idempotencyKey, sig: error?.message || "failed"
        })
        throw error;
    }
}