'use server'

import { connectToDatabase } from "..";
import Coin from "../models/coin.model";
import Transaction from "../models/transaction.model";
import { startOfDay } from "date-fns";
import { toZonedTime, fromZonedTime } from "date-fns-tz";

type MintResponse = {
    companyId: string;
    name: string;
    symbol: string;
    decimals: number;
    supply: string;
    mintAddress: string;
    metadataUri: string;
    treasuryPubkey: string;
    authorities: { mint: string; freeze: string; };
}

// Function to create a new coin document in the database
export async function createNewCoin(newCoinData: MintResponse) {
    await connectToDatabase();

    const newCoin = await Coin.create({
        companyId: newCoinData.companyId,
        name: newCoinData.name,
        symbol: newCoinData.symbol,
        decimals: newCoinData.decimals,
        initialSupply: newCoinData.supply,
        currentSupply: "0",
        mintAddress: newCoinData.mintAddress,
        metadataUri: newCoinData.metadataUri,
        treasuryPubkey: newCoinData.treasuryPubkey,
        authorities: {
            mint: newCoinData.authorities.mint,
            freeze: newCoinData.authorities.freeze || null,
        },
    });

    return;
}

// Function to get all coins for a specific company
export async function getCoinsByCompanyId(companyId: string) {
    await connectToDatabase();

    const coins = await Coin.find({ companyId });
    console.log("COINS FOUND: ", coins);
    return JSON.parse(JSON.stringify(coins));
}

// Function to get a coin by its ID
export async function getCoinById(coinId: string) {
    await connectToDatabase();

    const coin = await Coin.findById(coinId);
    console.log("COIN FOUND: ", coin);
    return JSON.parse(JSON.stringify(coin));
}


// Function to get recipient address from environment variable
export async function getRecipientAddress() {
    const recipientAddress = process.env.RECIPIENT_ADDRESS;
    if (!recipientAddress) {
        throw new Error("Recipient address is not defined");
    }

    const recipient = { address: recipientAddress };
    return JSON.parse(JSON.stringify(recipient));
}

// Function to get minting authority address from environment variable
export async function getMintingAuthorityAddress() {
    const mintingAddress = process.env.MINTING_AUTHORITY;
    if (!mintingAddress) {
        throw new Error("Minting authority address is not defined");
    }

    const minting = { address: mintingAddress };
    return JSON.parse(JSON.stringify(minting));
}

// Function to get sparkline data for a coin since the start of the current day
export async function getSparklineData({coinId, availableData}: {coinId: string, availableData?: string[] | null}) {
    await connectToDatabase();

    const tz = 'America/Los_Angeles';
    const now = new Date();
    const nowInLA = toZonedTime(now, tz);
    const laMidnight = startOfDay(nowInLA);
    const startOfTodayLA = fromZonedTime(laMidnight, tz); // UTC Date

    const data = await Transaction
        .find({ CoinId: coinId, createdAt: { $gte: startOfTodayLA } })
        .sort({ createdAt: 1 });

    // only return data points not already available on client

    if (availableData && availableData.length > 0) {
        const filteredData = data.filter(tx => !availableData.includes(tx._id.toString()));
        return JSON.parse(JSON.stringify(filteredData));
    }

    return JSON.parse(JSON.stringify(data));
}