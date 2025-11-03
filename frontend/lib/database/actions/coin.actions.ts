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
    });

    return;
}

export async function getCoinsByCompanyId(companyId: string) {
    await connectToDatabase();

    const coins = await Coin.find({ companyId });
    console.log("COINS FOUND: ", coins);
    return JSON.parse(JSON.stringify(coins));
}