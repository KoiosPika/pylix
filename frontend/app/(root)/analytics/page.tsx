import { Rubik } from "next/font/google"
import Sidebar from "@/components/shared/Sidebar";
import Doughnut from "@/components/shared/Doughnut"
import metadata from "../../../metadata.json"
import BarChart from "@/components/shared/BarChart";
import PerformanceLine from "@/components/shared/PerformanceLine";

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
                        <div className="h-155 w-full flex justify-between items-center flex-row p-[70px]">
                            {/*The left part */}
                            <div className="h-130 w-380 border-2 border-gray-400 rounded-xl flex flex-col gap-3 bg-white">
                                <div className="h-13 w-full flex items-center px-3">
                                    <p className="text-[30px] font-normal text-gray-500">Allocated Vs. Distributed Coins</p>
                                </div>
                                <div className="h-120 w-full flex justify-center items-center">
                                    <BarChart
                                        labels={["$SRN", "$DOG", "$SIMS", "$CAT", "$OWL", "$ORCH", "$LYD", "$MRV"]}
                                        allocated={[9000, 20000, 5700, 7000, 1900, 12000, 5000, 6700]}
                                        distributed={[4000, 4000, 1200, 3500, 600, 11000, 2000, 3500]} 
                                        allocatedTitle={"Allocated"} 
                                        distributedTitle={"Distributed"}/>
                                </div>
                            </div>
                            {/*The right part */}
                            <div className="h-120 w-155 rounded-xl flex flex-col items-center justify-center bg-white gap-7">
                                <div className="relative aspect-video flex justify-center">
                                    <video className="h-79 w-full" src="/bitcoin.mp4" loop autoPlay={true} muted preload="metadata" style={{ borderWidth: 2, boxShadow: '0px 8px 10px -3px grey', height: 350, width: 350, borderRadius: "50%" }} />
                                </div>
                                <div className="h-110 w-100 flex flex-col justify-center items-center gap-5 border-2 border-gray-400 rounded-xl">
                                    <div className="h-13 w-full flex justify-center px-3">
                                        <p className="text-[30px] font-normal text-gray-500">Number of Coins Owned</p>
                                    </div>
                                    <div className="h-14 w-full flex justify-center items-center px-3">
                                        <p className="text-[60px] font-bold text-black">200</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/*The bottom part of the right part */}
                        <div className="h-170 w-full flex justify-between items-center flex-row pr-[70px] pl-[70px]">
                            {/*The right part */}
                            <div className="h-150 w-380 border-2 border-gray-400 rounded-xl flex flex-col gap-3 bg-white">
                                <div className="h-13 w-full flex items-center px-3">
                                    <p className="text-[30px] font-normal text-gray-500">Coins Performance</p>
                                </div>
                                <div className="h-120 w-full flex justify-center items-center">
                                    <PerformanceLine
                                        initialData={[400, 1000, 300, 5000, 2300, 260, 4300, 200, 160, 610, 5020,
                                            930, 4100, 8200, 410, 6090]}/>
                                </div>
                            </div>
                            {/*The left part */}
                            <div className="h-150 w-155 bg-white border-2 border-gray-400 rounded-xl flex flex-col gap-7">
                                <div className="h-20 w-full flex items-center px-3">
                                    <p className="text-[30px] font-normal text-gray-500">Coins</p>
                                </div>
                                <div className="h-100 w-full flex justify-center items-center">
                                    <Doughnut
                                        labels={metadata[0].labels}
                                        values={metadata[0].values}
                                        colors={metadata[0].colors}
                                        hovercolors={metadata[0].hovercolors}
                                    />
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