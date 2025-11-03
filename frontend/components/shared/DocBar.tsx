"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function DocBar() {
    const pathname = usePathname();

    const isActive = (href: string) =>
        pathname === href || pathname.startsWith(href + "/");

    return (
        <div className="h-90 w-full flex justify-center items-center flex-col gap-7">
            {/* Introduction */}
            <Link
                href="/documentation/introduction"
                className={`flex flex-row items-center gap-6 w-[250px] px-2 py-3 rounded-lg transition 
                ${isActive("/documentation/introduction") ? "bg-gray-300" : "hover:bg-gray-200"}`}>
                <p className="text-[30px] font-normal text-[#654BF6] hover:font-bold cursor-pointer">Introduction</p>
            </Link>
            {/* Charges */}
            <Link
                href="/documentation/second"
                className={`flex flex-row items-center gap-6 w-[250px] px-2 py-3 rounded-lg transition 
                ${isActive("/documentation/second") ? "bg-gray-300" : "hover:bg-gray-200"}`}>
                <p className="text-[30px] font-normal text-[#654BF6] hover:font-bold cursor-pointer">Endpoints</p>
            </Link>
            {/* Errors */}
            <Link
                href="/documentation/third"
                className={`flex flex-row items-center gap-6 w-[250px] px-2 py-3 rounded-lg transition 
                ${isActive("/documentation/third") ? "bg-gray-300" : "hover:bg-gray-200"}`}>
                <p className="text-[30px] font-normal text-[#654BF6] hover:font-bold cursor-pointer">Transactions</p>
            </Link>
            {/* Responses */}
            <Link
                href="/documentation/fourth"
                className={`flex flex-row items-center gap-6 w-[250px] px-2 py-3 rounded-lg transition 
                ${isActive("/documentation/fourth") ? "bg-gray-300" : "hover:bg-gray-200"}`}>
                <p className="text-[30px] font-normal text-[#654BF6] hover:font-bold cursor-pointer">Functions</p>
            </Link>
        </div>
    )
}
