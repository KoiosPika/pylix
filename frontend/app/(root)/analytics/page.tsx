import { Rubik } from "next/font/google"
import Sidebar from "@/components/shared/Sidebar";
import Doughnut from "@/components/shared/Doughnut"
import BarChart from "@/components/shared/BarChart";
import barcharts from "../../../barcharts.json"
import metadata from "../../../metadata.json"

const rubikFont = Rubik({
    subsets: ["latin"],
    weight: ["400"]
})

const page = () => {
    return (
        <div className={`h-screen w-screen flex justify-center items-center bg-[#d7d7ce] ${rubikFont.className}`}>
            {/* the box in the middle of big screen */}
            <div className="h-320 w-700 bg-[#ffffff] rounded-[25px]" style={{ borderWidth: 2, boxShadow: '0px 8px 10px -4px grey' }}>
                {/* container for splitting the white box into three sections */}
                <div className="h-full w-full rounded-[60px] flex flex-row overflow-hidden">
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
                    {/*The right part of the white box */}
                    <div className="h-full w-584 bg-white flex flex-col">
                        {/*The top part of the right part */}
                        <div className="h-107 w-full flex justify-between items-center flex-row gap-2 p-[80px]">
                            {/*The left box */}
                            <div className="h-103 w-140 bg-white border-2 border-gray-400 rounded-xl flex justify-center items-center flex-col">
                                <p className="text-[90px] font-bold text-black">2,594</p>
                                <p className="text-[25px] font-normal text-gray-400">Active Players</p>
                            </div>
                            {/*The middle box */}
                            <div className="h-103 w-140 bg-white border-2 border-gray-400 rounded-xl flex flex-col">
                                <div className="h-13 w-full flex items-center px-3">
                                    <p className="text-[23px] font-normal text-gray-500">Allocated vs Distributed Tokens</p>
                                </div>
                                <div className="h-85 w-full flex justify-center items-center">
                                    <Doughnut
                                        labels={metadata[0].labels}
                                        values={metadata[0].values}
                                        colors={metadata[0].colors}
                                        hovercolors={metadata[0].hovercolors}
                                    />
                                </div>
                            </div>
                            {/*The right box */}
                            <div className="h-103 w-220 bg-white border-2 border-gray-400 rounded-xl flex flex-col">
                                <div className="h-13 w-full flex items-center px-3">
                                    <p className="text-[23px] font-normal text-gray-500">Players Age Distribution</p>
                                </div>
                                <div className="h-85 w-full flex justify-center items-center">
                                    <BarChart
                                        title={barcharts[0].title}
                                        labels={barcharts[0].labels}
                                        values={barcharts[0].values}
                                        colors={barcharts[0].backgroundColor}
                                        borderColors={barcharts[0].borderColor}
                                        hovercolors={barcharts[0].hoverBackgroundColor}
                                    />
                                </div>
                            </div>
                        </div>
                        {/*The middle part of the right part */}
                        <div className="h-107 w-full flex justify-between items-center flex-row p-[80px]">
                            {/*The left part */}
                            <div className="h-103 w-380 bg-white border-2 border-gray-400 rounded-xl flex flex-col">
                                <div className="h-13 w-full flex items-center px-3">
                                    <p className="text-[30px] font-normal text-gray-500">Daily Tokens Earned</p>
                                </div>
                                <div className="h-85 w-full flex justify-center items-center">
                                    <BarChart
                                        title={barcharts[1].title}
                                        labels={barcharts[1].labels}
                                        values={barcharts[1].values}
                                        colors={barcharts[1].backgroundColor}
                                        borderColors={barcharts[1].borderColor}
                                        hovercolors={barcharts[1].hoverBackgroundColor}
                                    />
                                </div>
                            </div>
                            {/*The right part */}
                            <div className="h-103 w-140 bg-white border-2 border-gray-400 rounded-xl flex flex-col">
                                <div className="h-13 w-full flex items-center px-3">
                                    <p className="text-[30px] font-normal text-gray-500">Gender</p>
                                </div>
                                <div className="h-85 w-full flex justify-center items-center">
                                    <Doughnut
                                        labels={metadata[1].labels}
                                        values={metadata[1].values}
                                        colors={metadata[1].colors}
                                        hovercolors={metadata[1].hovercolors}
                                    />
                                </div>
                            </div>
                        </div>
                        {/*The bottom part of the right part */}
                        <div className="h-107 w-full grid grid-cols-3 gap-4 p-5">
                            {/*Top Countries */}
                            <div className="rounded-xl flex flex-col border-2 border-gray-400">
                                <div className="h-17 w-full flex items-center border-b-2 border-gray-300 px-3">
                                    <p className="text-[30px] font-normal text-gray-500">Top Countries</p>
                                </div>
                            </div>
                             {/*Top Spenders */}
                            <div className="rounded-xl flex flex-col border-2 border-gray-400">
                                 <div className="h-17 w-full flex items-center border-b-2 border-gray-300 px-3">
                                    <p className="text-[30px] font-normal text-gray-500">Top Spenders</p>
                                </div>
                            </div>
                             {/*Top Earners */}
                            <div className="rounded-xl flex flex-col border-2 border-gray-400">
                                 <div className="h-17 w-full flex items-center border-b-2 border-gray-300 px-3">
                                    <p className="text-[30px] font-normal text-gray-500">Top Earners</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default page