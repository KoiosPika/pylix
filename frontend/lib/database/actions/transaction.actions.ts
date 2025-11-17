'use server'

import { connectToDatabase } from "..";
import Coin from "../models/coin.model";
import Transaction, { ITransaction } from "../models/transaction.model";

const populateTransaction = (query: any) => {
    return query
        .populate({ path: 'CoinId', model: Coin, select: '_id symbol name' })
}

export async function createTransaction(transactionData: ITransaction) {
    await connectToDatabase();

    const newTransaction = await Transaction.create(transactionData);
    console.log("TRANSACTION CREATED: ", newTransaction);
    return;
}

export async function getCompanyTransactions(companyId: string) {
    await connectToDatabase();

    const transactionsQuery = Transaction.find({ CompanyId: companyId });
    const transactions = await populateTransaction(transactionsQuery);
    return JSON.parse(JSON.stringify(transactions));
}

export async function createDummyTransaction() {
    await connectToDatabase();

    const all_coins_ids = await Coin.find().select('_id');

    const coinId = all_coins_ids[Math.floor(Math.random() * all_coins_ids.length)]._id;

    const coin = await Coin.findById(coinId);

    if (!coin) {
        console.error("Coin not found");
        return;
    }

    // random number between 10 and Number(coin?.initialSupply) * 0.01
    const transactionAmount = Math.floor(Math.random() * (Number(coin?.initialSupply) * 0.01 - 10 + 1)) + 10;

    coin.currentSupply = (Number(coin.currentSupply) + transactionAmount).toString();
    coin.initialSupply = (Number(coin.initialSupply) - transactionAmount).toString();
    await coin.save();

    // combination of random letters and numbers of length 44
    const DummyWalletAddress = Array(44).fill(0).map(() => {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        return chars.charAt(Math.floor(Math.random() * chars.length));
    }).join('');

    const newTransaction = await Transaction.create({
        CompanyId: coin?.companyId || '',
        CoinId: coinId,
        userWallet: DummyWalletAddress,
        amount: transactionAmount.toString(),
        signature: 'DUMMY_SIGNATURE',
        idempotencyKey: `DUMMY_IDEMPOTENCY_${Date.now()}`,
    });

    console.log("DUMMY TRANSACTION CREATED: ", newTransaction);
    return;
}

export async function getTransactionsLastWeek(companyId: string) {
    await connectToDatabase();

    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const transactions = await Transaction
        .find({
            CompanyId: companyId,
            createdAt: { $gte: sevenDaysAgo }
        })
        .sort({ createdAt: 1 });

    const MS_IN_DAY = 24 * 60 * 60 * 1000;

    // [{ 1: [{CoinID: "", count: 1}, {CoinID: "", count: 2}], 2: [...], ..., 7: [...] }]
    const buckets: any = { 1: [], 2: [], 3: [], 4: [], 5: [], 6: [], 7: [] };

    transactions.forEach((tx: any) => {

        const createdAt = tx.createdAt instanceof Date ? tx.createdAt : new Date(tx.createdAt);

        const diffDays = Math.floor(
            (createdAt.getTime() - sevenDaysAgo.getTime()) / MS_IN_DAY
        );

        const key = diffDays + 1; // 1..7

        // Check if CoinId already exists in the bucket
        const existingCoinIndex = buckets[key].findIndex((item: any) => item.CoinId.toString() === tx.CoinId.toString());
        if (existingCoinIndex !== -1) {
            // Increment the count
            buckets[key][existingCoinIndex].count += Number(tx.amount);
        } else {
            // Add new entry
            buckets[key].push({ CoinId: tx.CoinId, count: Number(tx.amount) });
        }

        console.log(buckets);
    });

    // buckets[1] = oldest; buckets[7] = newest
    return JSON.parse(JSON.stringify(buckets));

}

// CompanyId: { type: Schema.Types.ObjectId, required: true, index: true, ref: "Company" },
//     CoinId: { type: Schema.Types.ObjectId, required: true, index: true, ref: "Coin" },
//     userWallet: { type: String, required: true, index: true },
//     amount: { type: String, required: true },
//     signature: { type: String, required: true },
//     idempotencyKey: { type: String, required: true, index: true },
//     createdAt: { type: Date, default: () => new Date() },
//     updatedAt: { type: Date, default: () => new Date() },