"use client";

import React, { use, useState } from 'react'
import { Fragment, useMemo, useRef, useEffect } from "react";
import TransactionSum from './TransactionSum';
import { Rubik } from 'next/font/google';
import { getCompanyTransactions } from '@/lib/database/actions/transaction.actions';
import { Transaction } from '@/lib/abc';

const rubikFont = Rubik({
    subsets: ["latin"],
    weight: ["400"]
})

//Get date from string
function toDate(v: string | Date): Date {
    return v instanceof Date ? v : new Date(v);
}

// To make dat of the format (Month Day, Year)
function formatDate(d: Date) {
    const month = d.toLocaleString("en-US", { month: "short" });
    const day = d.getDate();
    const year = d.getFullYear();
    return `${month} ${day},${year}`;
}

// To group transactions by date
function groupByDate(rows: Transaction[]) {
    const sorted = [...rows].sort(
        (a, b) => toDate(b.createdAt).getTime() - toDate(a.createdAt).getTime()
    );
    const map = new Map<string, Transaction[]>();
    for (const tx of sorted) {
        const date = toDate(tx.createdAt);
        const time = date.getTime();
        if (Number.isNaN(time)) continue;

        const key =
            `${date.getFullYear()}-` + `${String(date.getMonth() + 1).padStart(2, "0")}-` + `${String(date.getDate()).padStart(2, "0")}`;

        if (!map.has(key)) map.set(key, []);
        map.get(key)!.push(tx);
    }
    return map;
}

// For choosing the color of the line seperating the CoinSymbol and WalletID
function lineSeparator(amount: number) {
    return amount <= 1000
        ? "from-blue-500 to-green-300"
        : amount <= 5000
            ? "from-red-600 to-orange-200"
            : amount <= 10000
                ? "from-pink-500 to-yellow-200"
                : "from-orange-950 to-gray-400";
}

type props = { playSound?: () => void };

const TransactionPanel = ({ playSound }: props) => {
    const [existingTxs, setExistingTxs] = useState([]);
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const previousCount = useRef<number>(0);


    useEffect(() => {
        let cancelled = false;

        (async () => {
            const res = await getCompanyTransactions("68f5f4c35872994f1c12f124");

            console.log("TRANSACTIONS FETCHED: ", res);
            if (!cancelled){
                setTransactions(res);
                setExistingTxs(res);
            }
        })();

        return () => { cancelled = true; };
    }, []);

    useEffect(() => {
        const interval = setInterval(() => {
            // Check for new transactions
            (async () => {
                const res = await getCompanyTransactions("68f5f4c35872994f1c12f124");
                if (res.length > existingTxs.length) {
                    setTransactions(res);
                    setExistingTxs(res);
                    playSound?.();
                }
            })();
        }, 300000);

        return () => clearInterval(interval);
    }, [transactions]);

    // derive groups from transactions (no extra state needed)
    const groups = useMemo(
        () => groupByDate(transactions),
        [transactions]
    );

    // if you want to detect newly added transactions:
    useEffect(() => {
        const count = transactions.length;
        if (previousCount.current && count > previousCount.current) {
            playSound?.();
        }
        previousCount.current = count;
    }, [transactions, playSound]);

    return (
        <div className={`${rubikFont.className}`}>
            {[...groups.entries()].map(([groupkey, items]) => {
                const headingDate = formatDate(toDate(items[0].createdAt));

                return (
                    <Fragment key={groupkey}>
                        <div className="h-16 w-full flex justify-center items-center">
                            <p className="text-[24px] font-bold text-gray-500">{headingDate}</p>
                        </div>

                        {items.map((tx:any, idx) => (
                            // When the user clicks on a transaction in the Dashboard page, the website shall allow the user to view information about this transaction
                            <TransactionSum
                                key={`${groupkey}-${idx}-${tx.symbol}-${tx.userWallet}`}
                                tx={tx}
                                trigger={
                                    <button
                                        type='button'
                                        className="h-21 w-full flex flex-row justify-between items-center hover:bg-gray-200 cursor-pointer"
                                    >
                                        <p className="text-[27px] w-[90px] font-bold text-black ml-20">${(tx.CoinId.symbol).slice(0,5)}</p>
                                        <div className={`h-[50px] w-[5px] bg-gradient-to-b ${lineSeparator(Number(tx.amount))} rounded-sm`}></div>
                                        <div className="h-[50px] w-[180px] flex justify-center flex-col mr-15">
                                            <p className="text-[18px] font-normal text-black">{Number(tx.amount).toLocaleString()} Tokens</p>
                                            <p className="text-[16px] font-bold text-black">{(tx.userWallet).slice(0, 16)}{`...`}</p>
                                        </div>
                                    </button>
                                }
                            />
                        ))}
                        <div className='h-6'></div>
                    </Fragment>
                );
            })}
        </div>
    )
}

export default TransactionPanel