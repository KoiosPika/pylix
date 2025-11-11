'use server'

import { connectToDatabase } from "..";
import Coin from "../models/coin.model";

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

export async function createNewCoin(newCoinData: MintResponse) {
    await connectToDatabase();

    const newCoin = await Coin.create({
        companyId: newCoinData.companyId,
        name: newCoinData.name,
        symbol: newCoinData.symbol,
        decimals: newCoinData.decimals,
        initialSupply: newCoinData.supply,
        currentSupply: newCoinData.supply,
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

export async function getCoinsByCompanyId(companyId: string) {
    await connectToDatabase();

    const coins = await Coin.find({ companyId });
    console.log("COINS FOUND: ", coins);
    return JSON.parse(JSON.stringify(coins));
}

export async function getCoinById(coinId: string) {
    await connectToDatabase();

    const coin = await Coin.findById(coinId);
    console.log("COIN FOUND: ", coin);
    return JSON.parse(JSON.stringify(coin));
}

export async function getRecipientAddress() {
    const recipientAddress = process.env.RECIPIENT_ADDRESS;
    if (!recipientAddress) {
        throw new Error("Recipient address is not defined");
    }

    const recipient = { address: recipientAddress };
    return JSON.parse(JSON.stringify(recipient));
}