'use client';

import React, { useEffect, useState } from 'react'
import { Dialog, DialogClose, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog'
import { Rubik } from 'next/font/google'
import { useSession } from 'next-auth/react';
import { ICompany } from '@/lib/database/models/company.model';
import { getCompanyByEmail } from '@/lib/database/actions/company.actions';
import { Input } from '../ui/input';

const rubikFont = Rubik({
    subsets: ["latin"],
    weight: ["400"]
})

const RotateKeyDialog = () => {

    const session = useSession();

    const [company, setCompany] = useState<ICompany | null>(null);
    const [loading, setLoading] = useState(false);
    const [response, setResponse] = useState(null);
    const [apiKey, setApiKey] = useState("");

    useEffect(() => {
        if (session.status === 'authenticated') {
            const sessionEmail = (session.data?.user?.email ?? '') as string;

            async function fetchCompany() {
                const company = await getCompanyByEmail(sessionEmail);
                console.log('Fetched company:', company);
                setCompany(company);
            }

            fetchCompany();
        }
    }, [session.status, session.data?.user?.email]);

    // Function to handle API key rotation
    const handleRotateKey = async () => {
        const payload = {
            companyId: company?._id
        }
        setLoading(true);
        try {
            const response = await fetch('http://localhost:4000/v1/api-keys/rotate', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'x-api-key': apiKey,
                    "x-admin-secret": "dev-admin-only-change-me"
                },
                body: JSON.stringify(payload),
            });
            const data = await response.json();
            console.log('Rotate API Key response:', data);
            setResponse(data);
        } catch (error) {
            console.error('Error rotating API key:', error);
        } finally {
            setLoading(false);
        }
    }

    return (
        <Dialog>
            <DialogTrigger>
                <div className="w-full">
                    <p className="bg-red-500 text-center py-2 px-7 text-[30px] text-white font-bold rounded-md">Rotate your API Key Here </p>
                </div>
            </DialogTrigger>
            <DialogContent className={`h-[700px] w-[800px] bg-[#FAFAFB] ${rubikFont.className}`}>
                <DialogHeader>
                    <DialogTitle className="h-15 w-full flex flex-col justify-center">
                        <p className="text-[40px] font-bold text-black">Rotate API Key</p>
                    </DialogTitle>
                    <DialogClose className={`absolute right-3 top-3 text-bold text-black text-[25px] text-bold ${rubikFont.className}`}>
                        X
                    </DialogClose>
                </DialogHeader>
                <div>
                    <div className="h-35 w-full flex flex-col justify-center p-3 gap-3">
                        <p className="text-[25px] text-black font-bold">To rotate your API Key, please click the button below.</p>
                    </div>
                    <div className="flex flex-col gap-3 pt-5">
                        <p className="text-[25px] text-black font-bold">Paste your API Key Below:</p>
                        <Input
                            className="h-[60px] w-full text-[25px] placeholder:text-[25px] bg-[#E6E6EF]"
                            type="text"
                            value={apiKey}
                            onChange={(e) => setApiKey(e.target.value)}
                            placeholder="API Key" />
                    </div>
                    <div className="flex justify-center items-center">
                        <button onClick={handleRotateKey} disabled={loading} className="h-15 w-60 bg-red-600 text-white rounded-md mt-4 font-bold text-[25px]">{loading ? 'Rotating...' : 'Rotate API Key'}</button>
                    </div>
                </div>
                <DialogFooter>
                        <div className="h-35 w-full flex flex-col justify-center p-3 gap-3">
                            {response && (
                                <>
                                    <p className="text-[25px] text-black font-bold">Your new API Key:</p>
                                    <div className='flex flex-row items-center gap-3'>
                                        <p className="text-[20px] text-black font-normal break-all">{(response as any).apiKey}</p>
                                        <button className="bg-blue-500 text-white px-3 py-1 rounded-md text-[16px]" onClick={() => {
                                            navigator.clipboard.writeText((response as any).apiKey);
                                        }}>{navigator.clipboard ? 'Copy' : 'Clipboard not supported'}</button>
                                    </div>
                                    <p className="text-[20px] text-red-600 font-bold">Please copy and store this API Key securely. You won't be able to see it again!</p>
                                </>
                            )}
                        </div>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}

export default RotateKeyDialog