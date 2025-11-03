import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"
import { Rubik } from "next/font/google"
import Sidebar from "@/components/shared/Sidebar";
import SettingsOption from "@/components/shared/SettingsOption";

const rubikFont = Rubik({
    subsets: ["latin"],
    weight: ["400"]
})

const page = () => {
    return (
        // the laptop screen
        <div className={`h-screen w-screen flex justify-center items-center bg-[#d7d7ce] ${rubikFont.className}`}>
            {/* the box in the middle of big screen */}
            <div className="h-320 w-700 bg-[#ffffff] rounded-[25px]" style={{ borderWidth: 2, boxShadow: '0px 8px 10px -4px grey' }}>
                {/* container for splitting the white box into three sections */}
                <div className="h-full w-full rounded-[25px] flex flex-row overflow-hidden">
                    {/* the left part of the white box */}
                    <div className="h-full w-116 flex flex-col border-r-2 border-gray-300">
                        {/* the logo and app name part */}
                        <div className="h-55 w-full flex justify-center items-center flex-row gap-6">
                            <div className="h-25 w-25 rounded-full">
                                <img src="/logo.jpg" alt="icon" className="h-full w-full" />
                            </div>
                            <p className="text-[50px] font-bold text-black">Pylix</p>
                        </div>
                        {/* The profile and company name part */}
                        <div className="h-118 w-full flex justify-center items-center flex-col gap-4">
                            <img src="/company.jpg" alt="icon" className=" h-40 w-40 rounded-lg" style={{ borderWidth: 2, boxShadow: '0px 8px 10px -3px grey' }} />
                            <p className={"text-[40px] font-bold text-black"}>Monster Legends</p>
                            <p className="text-[20px] font-normal text-black">Moslegends@gmail.com</p>
                        </div>
                        {/* the list part including dashboard, analytics */}
                        <div className="h-147 w-full flex flex-col">
                            {/* menu part */}
                            <Sidebar />
                            {/* the part below the menu */}
                            <div className="h-57 w-full"></div>
                        </div>
                    </div>
                    {/* the right part of the white box */}
                    <SettingsOption />
                </div>
            </div>
        </div>
    )

}
export default page
