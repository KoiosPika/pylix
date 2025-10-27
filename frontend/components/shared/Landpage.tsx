"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const Landpage = () => {
    const pathname = usePathname();

    const isActive = (href: string) =>
        pathname === href || pathname.startsWith(href + "/");

    return (
        <div className="h-full w-410 flex flex-row justify-center items-center gap-2">
            {/* The Dashboard button */}
            <Link
                href="/dashboard"
                className={`h-20 w-75 rounded-md flex justify-center items-center  transition 
                ${isActive("/dashboard") ? "bg-[#30077d]  text-yellow-300" : "hover:bg-gray-200 hover:text-[#30077d] text-white"}`}>
                <p className="text-[30px] font-normal cursor-pointer">Dashboard</p>
            </Link>
            {/* The Terms of Use button */}
            <Link
                href="/terms"
                className={`h-20 w-75 rounded-md flex justify-center items-center  transition 
                ${isActive("/terms") ? "bg-[#30077d] text-yellow-300" : "hover:bg-gray-200 hover:text-[#30077d] text-white" }`}>
                <p className="text-[30px] font-normal cursor-pointer">Terms of Use</p>
            </Link>
            {/* The Privacy Policy button */}
            <Link
                href="/privacy"
                className={`h-20 w-75 rounded-md flex justify-center items-center  transition 
                ${isActive("/privacy") ? "bg-[#30077d]  text-yellow-300" : "hover:bg-gray-200 text-white hover:text-[#30077d]"}`}>
                <p className="text-[30px] font-normal cursor-pointer">Privacy Policy</p>
            </Link>
        </div>
    )
}
export default Landpage
