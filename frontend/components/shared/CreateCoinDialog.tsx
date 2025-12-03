'use client'

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
    DialogClose
} from "@/components/ui/dialog"

import React, { useEffect, useState } from 'react'
import { Input } from "../ui/input"
import { Rubik } from "next/font/google"
import Image from "next/image"
import { createNewCoin, getRecipientAddress } from "@/lib/database/actions/coin.actions"
import { useSession } from "next-auth/react"
import { getCompanyByEmail } from "@/lib/database/actions/company.actions"

const rubikFont = Rubik({
    subsets: ["latin"],
    weight: ["400"]
})

interface MintResponse {
    mint: string;
    ata: string;
    txSigMint: string;
}

interface CreateCoinDialogProps {
    onCoinCreated?: () => void;
}

const CreateCoinDialog = ({onCoinCreated}: CreateCoinDialogProps) => {

    const [newCoinData, setNewCoinData] = useState({ name: "", symbol: "", supply: "", apiKey: "" })
    const [loading, setLoading] = useState(false)
    const [copied, setCopied] = useState({ state: false, index: -1 })
    const [status, setStatus] = useState<"idle" | "success" | "error">("idle")
    // dummy
    const [data, setData] = useState<MintResponse | null>(null)
    const [company, setCompany] = useState<any>(null)
    const { data: session } = useSession();

    useEffect(() => {
        if (session && session.user) {
            const fetchCompany = async () => {
                try {
                    const res = await getCompanyByEmail(session?.user?.email!);
                    const companyData = res;
                    setCompany(companyData);
                    console.log("Fetched company data:", companyData);
                } catch (error) {
                    console.error("Error fetching company data:", error);
                }
            };
            fetchCompany();
        }
    }, [session])

    const handleCreateCoin = async () => {

        const recipientAddress = await getRecipientAddress();

        console.log("Recipient Address: ", recipientAddress.address);
        const payload = {
            decimals: 9,
            // recipient must be base 58 and between 32 and 44 characters
            recipient: recipientAddress.address,
            amount: "1000000000",
            metadata: {
                name: newCoinData.name,
                symbol: newCoinData.symbol.toUpperCase(),
                uri: "https://example.com/metadata.json"
            }
        }

        try {
            setLoading(true);
            const res = await fetch('http://localhost:4000/v1/solana/mints', {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "x-api-key": newCoinData.apiKey,
                    "x-admin-secret": "dev-admin-only-change-me"
                },
                body: JSON.stringify(payload)
            });

            const data = await res.json();

            setLoading(false);

            if (res.ok) {
                console.log("Coin created successfully:", data);
                setData({ mint: data.mint, ata: data.ata, txSigMint: data.txSigMint });

                await createNewCoin({
                    companyId: "68f5f4c35872994f1c12f124",
                    name: newCoinData.name,
                    symbol: newCoinData.symbol,
                    decimals: 9,
                    supply: newCoinData.supply,
                    mintAddress: data.mint,
                    metadataUri: "https://example.com/metadata.json",
                    treasuryPubkey: "your_treasury_pubkey",
                    authorities: { mint: data.authorities_mint, freeze: data.authorities_freeze || null }
                });

                setStatus("success");

            } else {
                console.error("Error creating coin:", data);
                setStatus("error");
            }

        } catch (error) {
            console.error("Error creating coin:", error);
        }
    }

    const copyToClipboard = (text: string, index: number) => {
        navigator.clipboard.writeText(text).then(() => {
            setCopied({ state: true, index });
            setTimeout(() => {
                setCopied({ state: false, index: -1 });
            }, 2000);
        });
    }

    return (
        <Dialog>
            <DialogTrigger>
                <div className="h-17 w-75 rounded-sm bg-gradient-to-r from-[#48A2E1] via-[#3357B5] to-[#4223A4] flex justify-center items-center ml-auto">
                    <p className="text-[27px] font-bold text-white">Create New Coin</p>
                </div>
            </DialogTrigger>
            {status === "idle" && <DialogContent className={`w-[700px] h-[800px] ${rubikFont.className}`}>
                <DialogHeader>
                    <DialogTitle className="text-[30px] pb-6 pt-1">Create New Coin</DialogTitle>
                    <DialogClose className={`absolute right-3 top-3 text-bold text-black text-[25px] text-bold ${rubikFont.className}`}>
                        X
                    </DialogClose>
                </DialogHeader>
                <div className="flex flex-col gap-3">
                    <p className="text-[25px] text-black font-bold">Name of Coin:</p>
                    <Input
                        className="h-[60px] w-full text-[25px] placeholder:text-[25px] bg-[#E6E6EF]"
                        value={newCoinData.name}
                        onChange={(e) => setNewCoinData({ ...newCoinData, name: e.target.value })}
                        placeholder="Coin Name" />
                </div>
                <div className="flex flex-col gap-3 pt-5">
                    <p className="text-[25px] text-black font-bold">Coin Symbol:</p>
                    <div className="flex flex-row items-center w-full gap-3 mb-2">
                        <p className="text-[25px]">$</p>
                        <Input
                            className="h-[60px] w-full text-[25px] placeholder:text-[25px] placeholder:lowercase uppercase bg-[#E6E6EF]"
                            value={newCoinData.symbol}
                            onChange={(e) => setNewCoinData({ ...newCoinData, symbol: e.target.value })}
                            placeholder="Coin Symbol" />
                    </div>
                </div>
                <div className="flex flex-col gap-3 pt-5">
                    <p className="text-[25px] text-black font-bold">Initial Supply:</p>
                    <Input
                        className="h-[60px] w-full text-[25px] placeholder:text-[25px] bg-[#E6E6EF]"
                        type="number"
                        value={newCoinData.supply}
                        onChange={(e) => setNewCoinData({ ...newCoinData, supply: e.target.value })}
                        placeholder="Initial Supply" />
                </div>
                <div className="flex flex-col gap-3 pt-5">
                    <p className="text-[25px] text-black font-bold">Paste your API Key Below:</p>
                    <Input
                        className="h-[60px] w-full text-[25px] placeholder:text-[25px] bg-[#E6E6EF]"
                        type="number"
                        value={newCoinData.apiKey}
                        onChange={(e) => setNewCoinData({ ...newCoinData, apiKey: e.target.value })}
                        placeholder="API Key" />
                </div>
                <div className="flex justify-center items-center">
                    <button className="h-15 w-60 bg-[#155DFC] text-white rounded-md mt-4 font-bold text-[25px]" onClick={handleCreateCoin} disabled={loading}>
                        {loading ? "Creating..." : "Create"}
                    </button>
                </div>
            </DialogContent>}
            {status === "success" && data && <DialogContent className={`w-[550px] h-[500px] ${rubikFont.className}`}>
                <DialogHeader>
                    <DialogTitle className="text-[30px]">Coin Created Successfully! 🎉</DialogTitle>
                </DialogHeader>
                <div className="mt-4 flex flex-col w-[450px] ml-5">
                    <p className="text-[25px] font-bold mb-1">Coin Mint Address:</p>
                    <div className="h-[50px] flex flex-row items-center justify-center border-2 border-black mb-7 rounded-md overflow-hidden">
                        <div className="w-[400px] text-[25px] overflow-hidden text-center m-2">{data.mint}</div>
                        {copied.index != 0 && <Image src="/clipboard.svg" alt="Copy Icon" width={50} height={24} className="cursor-pointer bg-gradient-to-r from-[#48A2E1] via-[#3357B5] to-[#4223A4] p-1" onClick={() => copyToClipboard(data.mint, 0)} />}
                        {copied.index === 0 && <Image src="/check.svg" alt="Copy Icon" width={50} height={24} className="cursor-pointer bg-gradient-to-r from-[#48A2E1] via-[#3357B5] to-[#4223A4] p-1" />}
                    </div>
                    <p className="text-[25px] font-bold mb-1">Coin ATA Address:</p>
                    <div className="h-[50px] flex flex-row items-center justify-center border-2 border-black mb-7 rounded-md overflow-hidden">
                        <div className="w-[400px] text-[25px] overflow-hidden text-center m-2">{data.ata}</div>
                        {copied.index != 1 && <Image src="/clipboard.svg" alt="Copy Icon" width={50} height={24} className="cursor-pointer bg-gradient-to-r from-[#48A2E1] via-[#3357B5] to-[#4223A4] p-1" onClick={() => copyToClipboard(data.ata, 1)} />}
                        {copied.index === 1 && <Image src="/check.svg" alt="Copy Icon" width={50} height={24} className="cursor-pointer bg-gradient-to-r from-[#48A2E1] via-[#3357B5] to-[#4223A4] p-1" />}
                    </div>
                    <p className="text-[25px] font-bold mb-1">Transaction Signature:</p>
                    <div className="h-[50px] flex flex-row items-center justify-center border-2 border-black mb-7 rounded-md overflow-hidden">
                        <div className="w-[400px] text-[25px] overflow-hidden text-center m-2">{data.txSigMint}</div>
                        {copied.index != 2 && <Image src="/clipboard.svg" alt="Copy Icon" width={50} height={24} className="cursor-pointer bg-gradient-to-r from-[#48A2E1] via-[#3357B5] to-[#4223A4] p-1" onClick={() => copyToClipboard(data.txSigMint, 2)} />}
                        {copied.index === 2 && <Image src="/check.svg" alt="Copy Icon" width={50} height={24} className="cursor-pointer bg-gradient-to-r from-[#48A2E1] via-[#3357B5] to-[#4223A4] p-1" />}
                    </div>
                </div>
            </DialogContent>}
            {status === "error" && <DialogContent className={`w-[500px] h-[250px] ${rubikFont.className}`}>
                <DialogHeader>
                    <DialogTitle className="text-[30px]">Error Creating Coin ❌</DialogTitle>
                    <DialogDescription className="text-[20px]">We apologize, some unexpected error occurred.</DialogDescription>
                </DialogHeader>
                <div>
                    <button className="h-[50px] w-full bg-gradient-to-r from-[#48A2E1] via-[#3357B5] to-[#4223A4] text-white rounded-md mt-4 font-bold text-[25px]" onClick={() => { setStatus("idle"); setData(null); setNewCoinData({ name: "", symbol: "", supply: "", apiKey: "" }) }}>
                        Try Again
                    </button>
                </div>
            </DialogContent>}
        </Dialog>
    )
}

export default CreateCoinDialog