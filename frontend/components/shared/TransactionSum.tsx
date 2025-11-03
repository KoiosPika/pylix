import { Rubik } from "next/font/google"
import React from "react";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTrigger, DialogTitle, DialogClose } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const rubikFont = Rubik({
    subsets: ["latin"],
    weight: ["400"]
})

const TransactionSum = () => {
    return (
        <Dialog>
            <DialogTrigger>
                <Button className="h-21 w-full flex flex-row justify-between items-center bg-transparent hover:bg-gray-200">
                    <p className={`text-[27px] w-[90px] font-bold text-black ml-20 ${rubikFont.className}`}>$DOG</p>
                    <div className="h-[50px] w-[5px] bg-gradient-to-b from-blue-500 to-green-300 rounded-sm"></div>
                    <div className="h-[50px] w-[180px] flex justify-center flex-col mr-15">
                        <p className={`text-[18px] font-normal text-black ${rubikFont.className}`}>10 Tokens</p>
                        <p className={`text-[16px] font-bold text-black ${rubikFont.className}`}>2B567UIL0Q</p>
                    </div>
                </Button>
            </DialogTrigger>
            <DialogContent className={`h-225 w-170 bg-[#292A2D] ${rubikFont.className}`}>
                <DialogHeader>
                    <DialogTitle className="h-15 w-full flex flex-col justify-center">
                        <p className="text-[40px] font-normal text-gray-300">Transaction Info</p>
                    </DialogTitle>
                    <DialogClose className={`absolute right-3 top-3 text-bold text-white text-[25px] text-bold ${rubikFont.className}`}>
                        X
                    </DialogClose>
                </DialogHeader>
                <div>
                    <div className="h-35 w-full flex flex-col justify-center p-3 gap-3">
                        <p className="text-[25px] text-gray-300 font-normal">Name of Coin:</p>
                        <div className="h-[50px] bg-[#1C1C1E] rounded-lg "></div>
                    </div>
                    <div className="h-35 w-full flex flex-col justify-center p-3 gap-3">
                        <p className="text-[25px] text-gray-300 font-normal">Symbol of Coin:</p>
                        <div className="h-[50px] bg-[#1C1C1E] rounded-xl"></div>
                    </div>
                    <div className="h-35 w-full flex flex-col justify-center p-3 gap-3">
                        <p className="text-[25px] text-gray-300 font-normal">Number of Tokens:</p>
                        <div className="h-[50px] bg-[#1C1C1E] rounded-xl"></div>
                    </div>
                    <div className="h-35 w-full flex flex-col justify-center p-3 gap-3">
                        <p className="text-[25px] text-gray-300 font-normal">Date of Transaction:</p>
                        <div className="h-[50px] bg-[#1C1C1E] rounded-xl"></div>
                    </div>
                    <div className="h-35 w-full flex flex-col justify-center p-3 gap-3">
                        <p className="text-[25px] text-gray-300 font-normal">Destination wallet ID:</p>
                        <div className="h-[50px] bg-[#1C1C1E] rounded-xl"></div>
                    </div>
                </div>
                <DialogFooter>
                    <DialogClose asChild>
                        <div className={`h-15 w-full flex items-center justify-center ${rubikFont.className}`}>
                            <Button className="h-15 w-60 text-[30px] bg-transparent border-3 border-[#86B0F1] text-[#86B0F1]">Done</Button>
                        </div>
                    </DialogClose>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}

export default TransactionSum
