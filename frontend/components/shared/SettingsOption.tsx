"use client";

import { Rubik } from "next/font/google"
import React, { useState } from "react";
import { Button } from "../ui/button";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"

const rubikFont = Rubik({
    subsets: ["latin"],
    weight: ["400"]
})

let coin = "rania";

export default function SettingsPage() {

    const [tab, setTab] = useState("account")

    const toggleTab = (tab: string) => {
        setTab(tab)
    }

    return (
        <div className={`h-full w-584 bg-gradient-to-r from-white via-blue-100 to-[#4c339d] flex flex-col items-center gap-9 ${rubikFont.className}`}>
            {/* the top part of the right part */}
            <div className="h-[110px] w-[600px] flex flex-row justify-center items-center gap-1 mt-8 rounded-4xl bg-gradient-to-r from-[#48A2E1] via-[#3357B5] to-[#4223A4] border-4 border-[#4223A4] overflow-hidden">
                <div className={`${tab === "account" ? 'bg-white h-[110px] w-[300px] text-[30px] text-[#4223A4] font-bold flex justify-center items-center rounded-4xl cursor-pointer' : 'h-[110px] w-[300px] text-[30px] text-white font-bold flex justify-center items-center cursor-pointer'}`} onClick={() => toggleTab("account")}>Account Settings</div>
                <div className={`${tab === "coin" ? 'bg-white h-[110px] w-[300px] text-[30px] text-[#4223A4] font-bold flex justify-center items-center cursor-pointer rounded-4xl' : 'h-[110px] w-[300px] text-[30px] text-white flex justify-center items-center font-bold cursor-pointer'}`} onClick={() => toggleTab("coin")}>Coin Settings</div>
            </div>
            {tab === "account" &&
                <div className={`h-250 w-200 bg-gray-100 rounded-4xl flex flex-col items-center  ${rubikFont.className}`} style={{ borderWidth: 2, boxShadow: '0px 8px 10px -4px grey' }}>
                    <div className="h-20 w-full flex items-center">
                        <p className={`text-[30px] font-bold text-[#4223A4] ml-6`}>Company Name:</p>
                    </div>
                    <div className="h-20 w-180 flex items-center border-4 border-gray-400 rounded-xl">
                        <div className={`text-[35px] text-black font-normal ml-3`}>Skinma</div>
                    </div>
                    <div className="h-20 w-full flex items-center mt-5">
                        <p className={`text-[30px] font-bold text-[#4223A4] ml-6`}>Company Email:</p>
                    </div>
                    <div className="h-20 w-180 flex items-center border-4 border-gray-400 rounded-xl">
                        <div className={`text-[35px] text-black ml-3`}>Pylix@gmail.com</div>
                    </div>
                    <div className="h-20 w-full flex items-center mt-5">
                        <p className={`text-[30px] font-bold text-[#4223A4] ml-6`}>Company Password:</p>
                    </div>
                    <div className="h-20 w-180 flex items-center border-4 border-gray-400 rounded-xl">
                        <div className={`h-10 text-[40px] text-black ml-3`}>***********</div>
                    </div>
                    <div className="h-20 w-full flex items-center mt-5">
                        <p className={`text-[30px] font-bold text-[#4223A4] ml-6`}>Company Logo:</p>
                    </div>
                    <div className="h-55 w-55 flex justify-center items-center border-4 border-gray-400 rounded-xl overflow-hidden">
                        <div className="h-55 w-55 rounded-xl">
                            <img src="/logo.jpg" alt="icon" className="h-full w-full rounded-xl" />
                        </div>
                    </div>
                    <div className="h-20 w-70 flex justify-center items-center mt-10">
                        <Button className={`h-19 w-70 text-[35px] bg-[#4223A4]`}>Edit Info</Button>
                    </div>
                </div>}
            {tab === "coin" &&
                // The Entire Table
                <table className={`h-265 w-398 flex flex-col rounded-4xl items-center overflow-hidden ${rubikFont.className}`} style={{ borderWidth: 2, boxShadow: '0px 8px 10px -4px grey' }}>
                    <tbody className="bg-white">
                        {/* First Row */}
                        <tr className="flex flex-row w-full border-b-2 border-gray-300">
                            <td className="w-100 h-35 flex justify-center items-center border-gray-300 text-[35px] text-blue-500 font-bold">Symbol</td>
                            <td className="w-100 h-35 flex justify-center items-center border-gray-300 text-[35px] text-blue-500 font-bold">Coin Name</td>
                            <td className="w-100 h-35 flex justify-center items-center border-gray-300 text-[35px] text-blue-500 font-bold">Supply</td>
                            <td className="w-100 h-35 flex justify-center items-center border-gray-300 text-[35px] text-blue-500 font-bold"></td>
                        </tr>
                        {/* Second Row */}
                        <tr className="flex flex-row border-b-2 border-gray-300 bg-gray-200">
                            <td className="w-100 h-35 flex flex-row justify-center">
                                <div className="h-25 w-50 flex justify-center items-center rounded-xl mt-5 bg-gradient-to-r from-[#48A2E1] via-[#3357B5] to-[#4223A4]" style={{ borderWidth: 2, boxShadow: '0px 8px 10px -4px grey' }}>
                                    <div className="text-[45px] font-bold text-white">$SRN</div>
                                </div>
                            </td>
                            <td className="w-100 h-35 flex flex-row justify-center items-center border-gray-300 font-bold text-[45px]">Monster</td>
                            <td className="w-100 h-35 flex flex-row justify-center items-center border-gray-300 font-bold text-[45px]">12000</td>
                            <td className="w-100 h-35 flex flex-row justify-center items-center border-gray-300">
                                <Button className={`h-25 w-60 text-[25px] font-bold text-red-500 border-4 border-red-500 rounded-2xl bg-white`}>Transfer <br /> Ownership</Button>
                            </td>
                        </tr>
                        {/* Third Row */}
                        <tr className="flex flex-row border-b-2 border-gray-300">
                            <td className="w-100 h-35 flex flex-row justify-center">
                                <div className="h-25 w-50 flex justify-center items-center rounded-xl mt-5 bg-gradient-to-r from-[#48A2E1] via-[#3357B5] to-[#4223A4]" style={{ borderWidth: 2, boxShadow: '0px 8px 10px -4px grey' }}>
                                    <div className="text-[45px] font-bold text-white">$SRN</div>
                                </div>
                            </td>
                            <td className="w-100 h-35 flex flex-row justify-center items-center border-gray-300 font-bold text-[45px]">Monster</td>
                            <td className="w-100 h-35 flex flex-row justify-center items-center border-gray-300 font-bold text-[45px]">12000</td>
                            <td className="w-100 h-35 flex flex-row justify-center items-center border-gray-300">
                                <Button className={`h-25 w-60 text-[25px] font-bold text-red-500 border-4 border-red-500 rounded-2xl bg-white`}>Transfer <br /> Ownership</Button>
                            </td>
                        </tr>
                        {/* Fourth Row */}
                        <tr className="flex flex-row border-b-2 border-gray-300 bg-gray-200">
                            <td className="w-100 h-35 flex flex-row justify-center">
                                <div className="h-25 w-50 flex justify-center items-center rounded-xl mt-5 bg-gradient-to-r from-[#48A2E1] via-[#3357B5] to-[#4223A4]" style={{ borderWidth: 2, boxShadow: '0px 8px 10px -4px grey' }}>
                                    <div className="text-[45px] font-bold text-white">$SRN</div>
                                </div>
                            </td>
                            <td className="w-100 h-35 flex flex-row justify-center items-center border-gray-300 font-bold text-[45px]">Monster</td>
                            <td className="w-100 h-35 flex flex-row justify-center items-center border-gray-300 font-bold text-[45px]">12000</td>
                            <td className="w-100 h-35 flex flex-row justify-center items-center border-gray-300">
                                <Button className={`h-25 w-60 text-[25px] font-bold text-red-500 border-4 border-red-500 rounded-2xl bg-white`}>Transfer <br /> Ownership</Button>
                            </td>
                        </tr>
                        {/* Fifth Row */}
                        <tr className="flex flex-row border-b-2 border-gray-300">
                            <td className="w-100 h-35 flex flex-row justify-center">
                                <div className="h-25 w-50 flex justify-center items-center rounded-xl mt-5 bg-gradient-to-r from-[#48A2E1] via-[#3357B5] to-[#4223A4]" style={{ borderWidth: 2, boxShadow: '0px 8px 10px -4px grey' }}>
                                    <div className="text-[45px] font-bold text-white">$SRN</div>
                                </div>
                            </td>
                            <td className="w-100 h-35 flex flex-row justify-center items-center border-gray-300 font-bold text-[45px]">Monster</td>
                            <td className="w-100 h-35 flex flex-row justify-center items-center border-gray-300 font-bold text-[45px]">12000</td>
                            <td className="w-100 h-35 flex flex-row justify-center items-center border-gray-300">
                                <Button className={`h-25 w-60 text-[25px] font-bold text-red-500 border-4 border-red-500 rounded-2xl bg-white`}>Transfer <br /> Ownership</Button>
                            </td>
                        </tr>
                        {/* Sixth Row */}
                        <tr className="flex flex-row border-b-2 border-gray-300 bg-gray-200">
                            <td className="w-100 h-35 flex flex-row justify-center">
                                <div className="h-25 w-50 flex justify-center items-center rounded-xl mt-5 bg-gradient-to-r from-[#48A2E1] via-[#3357B5] to-[#4223A4]" style={{ borderWidth: 2, boxShadow: '0px 8px 10px -4px grey' }}>
                                    <div className="text-[45px] font-bold text-white">$SRN</div>
                                </div>
                            </td>
                            <td className="w-100 h-35 flex flex-row justify-center items-center border-gray-300 font-bold text-[45px]">Monster</td>
                            <td className="w-100 h-35 flex flex-row justify-center items-center border-gray-300 font-bold text-[45px]">12000</td>
                            <td className="w-100 h-35 flex flex-row justify-center items-center border-gray-300">
                                <Button className={`h-25 w-60 text-[25px] font-bold text-red-500 border-4 border-red-500 rounded-2xl bg-white`}>Transfer <br /> Ownership</Button>
                            </td>
                        </tr>
                        {/* seventh Row */}
                        <tr className="flex flex-row border-b-2 border-gray-300">
                            <td className="w-100 h-35 flex flex-row justify-center">
                                <div className="h-25 w-50 flex justify-center items-center rounded-xl mt-5 bg-gradient-to-r from-[#48A2E1] via-[#3357B5] to-[#4223A4]" style={{ borderWidth: 2, boxShadow: '0px 8px 10px -4px grey' }}>
                                    <div className="text-[45px] font-bold text-white">$SRN</div>
                                </div>
                            </td>
                            <td className="w-100 h-35 flex flex-row justify-center items-center border-gray-300 font-bold text-[45px]">Monster</td>
                            <td className="w-100 h-35 flex flex-row justify-center items-center border-gray-300 font-bold text-[45px]">12000</td>
                            <td className="w-100 h-35 flex flex-row justify-center items-center border-gray-300">
                                <Button className={`h-25 w-60 text-[25px] font-bold text-red-500 border-4 border-red-500 rounded-2xl bg-white`}>Transfer <br /> Ownership</Button>
                            </td>
                        </tr>
                        {/* eight Row */}
                        <tr className="flex flex-row border-b-2 border-gray-300 bg-gray-200">
                            <td className="w-100 h-35 flex flex-row justify-center">
                                <div className="h-25 w-50 flex justify-center items-center rounded-xl mt-5 bg-gradient-to-r from-[#48A2E1] via-[#3357B5] to-[#4223A4]" style={{ borderWidth: 2, boxShadow: '0px 8px 10px -4px grey' }}>
                                    <div className="text-[45px] font-bold text-white">$SRN</div>
                                </div>
                            </td>
                            <td className="w-100 h-35 flex flex-row justify-center items-center border-gray-300 font-bold text-[45px]">Monster</td>
                            <td className="w-100 h-35 flex flex-row justify-center items-center border-gray-300 font-bold text-[45px]">12000</td>
                            <td className="w-100 h-35 flex flex-row justify-center items-center border-gray-300">
                                <Button className={`h-25 w-60 text-[25px] font-bold text-red-500 border-4 border-red-500 rounded-2xl bg-white`}>Transfer <br /> Ownership</Button>
                            </td>
                        </tr>
                        {/* ninth Row */}
                        <tr className="flex flex-row border-b-2 border-gray-300">
                            <td className="w-100 h-35 flex flex-row justify-center">
                                <div className="h-25 w-50 flex justify-center items-center rounded-xl mt-5 bg-gradient-to-r from-[#48A2E1] via-[#3357B5] to-[#4223A4]" style={{ borderWidth: 2, boxShadow: '0px 8px 10px -4px grey' }}>
                                    <div className="text-[45px] font-bold text-white">$SRN</div>
                                </div>
                            </td>
                            <td className="w-100 h-35 flex flex-row justify-center items-center border-gray-300 font-bold text-[45px]">Monster</td>
                            <td className="w-100 h-35 flex flex-row justify-center items-center border-gray-300 font-bold text-[45px]">12000</td>
                            <td className="w-100 h-35 flex flex-row justify-center items-center border-gray-300">
                                <Button className={`h-25 w-60 text-[25px] font-bold text-red-500 border-4 border-red-500 rounded-2xl bg-white`}>Transfer <br /> Ownership</Button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            }
        </div>
    )
}
