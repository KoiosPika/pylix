'use client'

import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"
import { Rubik } from "next/font/google"
import Sparkline from "@/components/shared/Sparkline";
import Sidebar from "@/components/shared/Sidebar";
import CreateCoinDialog from "@/components/shared/CreateCoinDialog";
import SessionChecker from "@/components/shared/SessionChecker";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { use, useEffect, useState } from "react";
import Company, { ICompany } from "@/lib/database/models/company.model";
import { getCompanyByEmail } from "@/lib/database/actions/company.actions";
import Link from "next/link";
import { handleSignOut } from "../page";
import Image from "next/image";
import { getCoinsByCompanyId } from "@/lib/database/actions/coin.actions";
import CoinDialog from "@/components/shared/CoinDialog";

const rubikFont = Rubik({
  subsets: ["latin"],
  weight: ["400"]
})

const Page = () => {

  const session = useSession();
  const router = useRouter();

  const [company, setCompany] = useState<ICompany | null>(null);
  const [coins, setCoins] = useState<any[]>([]);

  useEffect(() => {
    if (session.status === 'unauthenticated') {
      router.replace('/log-in');
    }
  }, [session.status, router]);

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

  useEffect(() => {
    if (company) {
      async function fetchCoins() {
        const coinsData = await getCoinsByCompanyId(company?._id || '');
        setCoins(coinsData);
      }

      fetchCoins();
    }
  }, [company]);

  if (session.status === 'loading') {
    return (
      <div className='flex w-full justify-center items-center h-screen'>
        <p className='text-xl font-semibold'>Loading...</p>
      </div>
    );
  }

  return (
    // the laptop screen
    <div className={`h-screen w-screen flex justify-center items-center bg-[#d7d7ce] ${rubikFont.className}`}>
      {/* the box in the middle of big screen */}
      <div className="h-320 w-700 bg-[#ffffff] rounded-[60px]" style={{ borderWidth: 2, boxShadow: '0px 8px 10px -4px grey' }}>
        {/* container for splitting the white box into three sections */}
        <div className="h-full w-full rounded-[60px] flex flex-row overflow-hidden">
          {/* the left part of the white box */}
          <div className="h-full w-116 flex flex-col border-r-2 border-gray-300">
            {/* the logo and app name part */}
            <Link href={'/'} className="h-55 w-full flex justify-center items-center flex-row gap-6">
              <div className="h-25 w-25 rounded-full">
                <img src="/logo.jpg" alt="icon" className="h-full w-full" />
              </div>
              <p className="text-[50px] font-bold text-black">Pylix</p>
            </Link>
            {/* The profile and company name part */}
            <div className="h-118 w-full flex justify-center items-center flex-col gap-4">
              <Image src={company?.logo || "/company.jpg"} height={400} width={400} alt="icon" className="h-50 w-50 rounded-lg" style={{ borderWidth: 2, boxShadow: '0px 8px 10px -3px grey' }} />
              <p className={"text-[40px] font-bold text-black"}>{company?.name}</p>
              <p className="text-[20px] font-normal text-black">{company?.email}</p>
              <p className="text-[18px] border-2 border-gray-400 py-1 px-3 rounded-md font-normal text-black cursor-pointer" onClick={handleSignOut}>Log Out</p>
              <SessionChecker />
            </div>
            {/* the list part including dashboard, analytics */}
            <div className="h-147 w-full flex flex-col"> 
              {/* menu part */}
              <Sidebar />
              {/* the part below the menu */}
              <div className="h-57 w-full"></div>
            </div>
          </div>
          {/* the middle part of the white box */}
          <div className="h-full w-460 flex flex-col">
            {/* the top part of the middle part */}
            <div className="h-55 w-full flex items-center flex-row">
              {/* the left part where the user name is */}
              <div className="h-30 w-150 flex justify-center p-[50px] flex-col">
                <p className="text-[40px] font-bold text-black">Hello, {company?.name}</p>
                <p className="text-[17px] font-normal text-black">Today is {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
              </div>
              {/* the left part where the search bar is */}
              <div className="h-30 w-126 ml-auto flex justify-center items-center flex-row gap-7 px-10">
                <CreateCoinDialog />
              </div>
            </div>
            {/* the middle part where all the games are listed horizantely */}
            <div className="h-90 w-460 flex justify-center items-center">
              <ScrollArea className="py-2 px-10 h-[310px] w-full">
                <div className="flex gap-7">
                  {/*First Coin*/}
                  {coins && coins.map((coin, index) => (
                    <CoinDialog key={index} coin={coin} />
                  ))}
                </div>
                <ScrollBar orientation="horizontal" className="hidden" />
              </ScrollArea>
            </div>
            {/* the bottom part of the middle part */}
            <div className="h-175 w-full bg-white flex justify-center items-center border-t-2 border-gray-300">
              <div className="h-160 w-420 bg-white rounded-md p-4 flex justify-center items-center">
                <Sparkline initialData={[145.02, 145.06, 145.12, 145.03, 145.20]} />
              </div>
            </div>
          </div>
          {/*The right column where the transactions are recorded with their date*/}
          <div className="h-full w-116 flex flex-col border-l-2 border-gray-300">
            <div className="h-full w-124">
              {/*the top part with transaction as a title */}
              <div className="h-[140px] w-full flex items-center flex-row p-[50px]">
                <p className="text-[35px] font-bold text-black hover:font-bold">Transactions</p>
                <div className="ml-auto h-14 w-14 rounded-sm">
                  <img src="/bell.svg" alt="icon" className="h-full w-full" />
                </div>
              </div>
              {/*the transaction time and value */}
              <div className="h-full">
                <ScrollArea className="h-280">
                  {/*the transaction during the first date */}
                  <div className="h-16 w-full flex justify-center items-center">
                    <p className="text-[24px] font-bold text-gray-500">Oct 20,2021</p>
                  </div>
                  <div className="h-21 w-full flex flex-row justify-between items-center ">
                    <p className="text-[27px] w-[90px] font-bold text-black ml-20">$DOG</p>
                    <div className="h-[50px] w-[5px] bg-gradient-to-b from-blue-500 to-green-300 rounded-sm"></div>
                    <div className="h-[50px] w-[180px] flex justify-center flex-col mr-15">
                      <p className="text-[18px] font-normal text-black">10 Tokens</p>
                      <p className="text-[16px] font-bold text-black">2B567UIL0Q</p>
                    </div>
                  </div>
                  <div className="h-21 w-full flex flex-row justify-between items-center">
                    <p className="text-[27px] w-[90px] font-bold text-black ml-20">$NEXO</p>
                    <div className="h-[50px] w-[5px] bg-gradient-to-b from-red-600 to-orange-200 rounded-sm"></div>
                    <div className="h-[50px] w-[180px] flex justify-center flex-col mr-15">
                      <p className="text-[18px] font-normal text-black">6 Tokens</p>
                      <p className="text-[16px] font-bold text-black">BN89OJ345W</p>
                    </div>
                  </div>
                  <div className="h-21 w-full flex flex-row justify-between items-center ">
                    <p className="text-[27px] w-[90px] font-bold text-black ml-20">$AXEL</p>
                    <div className="h-[50px] w-[5px] bg-gradient-to-b from-pink-500 to-yellow-200 rounded-sm"></div>
                    <div className="h-[50px] w-[180px] flex justify-center flex-col mr-15">
                      <p className="text-[18px] font-normal text-black">20 Tokens</p>
                      <p className="text-[16px] font-bold text-black">TH56POL294</p>
                    </div>
                  </div>
                  <div className="h-21 w-full flex flex-row justify-between items-center">
                    <p className="text-[27px] w-[90px] font-bold text-black ml-20">$PEXA</p>
                    <div className="h-[50px] w-[5px] bg-gradient-to-b from-orange-950 to-gray-400 rounded-sm"></div>
                    <div className="h-[50px] w-[180px] flex justify-center flex-col mr-15">
                      <p className="text-[18px] font-normal text-black">2 Tokens</p>
                      <p className="text-[16px] font-bold text-black">MU9VE2503I</p>
                    </div>
                  </div>
                  {/*Separation Box*/}
                  <div className="h-10 w-full"></div>
                  {/*the transaction during the second date*/}
                  <div className="h-16 w-full flex justify-center items-center">
                    <p className="text-[24px] font-bold text-gray-500">Oct 18,2021</p>
                  </div>
                  <div className="h-21 w-full flex flex-row justify-between items-center ">
                    <p className="text-[27px] w-[90px] font-bold text-black ml-20">$MIRA</p>
                    <div className="h-[50px] w-[5px] bg-gradient-to-b from-blue-500 to-green-300 rounded-sm"></div>
                    <div className="h-[50px] w-[180px] flex justify-center flex-col mr-15">
                      <p className="text-[18px] font-normal text-black">36 Tokens</p>
                      <p className="text-[16px] font-bold text-black">001QSUB63X</p>
                    </div>
                  </div>
                  <div className="h-21 w-full flex flex-row justify-between items-center">
                    <p className="text-[27px] w-[90px] font-bold text-black ml-20">$ZARO</p>
                    <div className="h-[50px] w-[5px] bg-gradient-to-b from-red-600 to-orange-200 rounded-sm"></div>
                    <div className="h-[50px] w-[180px] flex justify-center flex-col mr-15">
                      <p className="text-[18px] font-normal text-black">112 Tokens</p>
                      <p className="text-[16px] font-bold text-black">9O16HTS77Z</p>
                    </div>
                  </div>
                  <div className="h-21 w-full flex flex-row justify-between items-center ">
                    <p className="text-[27px] w-[90px] font-bold text-black ml-20">$SOVA</p>
                    <div className="h-[50px] w-[5px] bg-gradient-to-b from-pink-500 to-yellow-200 rounded-sm"></div>
                    <div className="h-[50px] w-[180px] flex justify-center flex-col mr-15">
                      <p className="text-[18px] font-normal text-black">70 Tokens</p>
                      <p className="text-[16px] font-bold text-black">81PPS5WOW4</p>
                    </div>
                  </div>
                  <div className="h-21 w-full flex flex-row justify-between items-center">
                    <p className="text-[27px] w-[90px] font-bold text-black ml-20">$ZARO</p>
                    <div className="h-[50px] w-[5px] bg-gradient-to-b from-orange-950 to-gray-400 rounded-sm"></div>
                    <div className="h-[50px] w-[180px] flex justify-center flex-col mr-15">
                      <p className="text-[18px] font-normal text-black">11 Tokens</p>
                      <p className="text-[16px] font-bold text-black">IU37GH5XX4</p>
                    </div>
                  </div>
                  {/*Separation Box*/}
                  <div className="h-10 w-full"></div>
                  {/*the transaction during the second date*/}
                  <div className="h-16 w-full flex justify-center items-center">
                    <p className="text-[24px] font-bold text-gray-500">Sep 25,2021</p>
                  </div>
                  <div className="h-21 w-full flex flex-row justify-between items-center ">
                    <p className="text-[27px] w-[90px] font-bold text-black ml-20">$LUMO</p>
                    <div className="h-[50px] w-[5px] bg-gradient-to-b from-blue-500 to-green-300 rounded-sm"></div>
                    <div className="h-[50px] w-[180px] flex justify-center flex-col mr-15">
                      <p className="text-[18px] font-normal text-black">48 Tokens</p>
                      <p className="text-[16px] font-bold text-black">001QSUB63X</p>
                    </div>
                  </div>
                  <div className="h-21 w-full flex flex-row justify-between items-center">
                    <p className="text-[27px] w-[90px] font-bold text-black ml-20">$SOVA</p>
                    <div className="h-[50px] w-[5px] bg-gradient-to-b from-red-600 to-orange-200 rounded-sm"></div>
                    <div className="h-[50px] w-[180px] flex justify-center flex-col mr-15">
                      <p className="text-[18px] font-normal text-black">105 Tokens</p>
                      <p className="text-[16px] font-bold text-black">9O16HTS77Z</p>
                    </div>
                  </div>
                  <div className="h-21 w-full flex flex-row justify-between items-center ">
                    <p className="text-[27px] w-[90px] font-bold text-black ml-20">$PEXA</p>
                    <div className="h-[50px] w-[5px] bg-gradient-to-b from-pink-500 to-yellow-200 rounded-sm"></div>
                    <div className="h-[50px] w-[180px] flex justify-center flex-col mr-15">
                      <p className="text-[18px] font-normal text-black">9 Tokens</p>
                      <p className="text-[16px] font-bold text-black">81PPS5WOW4</p>
                    </div>
                  </div>
                  <div className="h-21 w-full flex flex-row justify-between items-center">
                    <p className="text-[27px] w-[90px] font-bold text-black ml-20">$DOG</p>
                    <div className="h-[50px] w-[5px] bg-gradient-to-b from-orange-950 to-gray-400 rounded-sm"></div>
                    <div className="h-[50px] w-[180px] flex justify-center flex-col mr-15">
                      <p className="text-[18px] font-normal text-black">56 Tokens</p>
                      <p className="text-[16px] font-bold text-black">L0SER71F9A</p>
                    </div>
                  </div>
                  {/*Separation Box*/}
                  <div className="h-10 w-full"></div>
                  {/*the transaction during the second date*/}
                  <div className="h-16 w-full flex justify-center items-center">
                    <p className="text-[24px] font-bold text-gray-500">Aug 10,2021</p>
                  </div>
                  <div className="h-21 w-full flex flex-row justify-between items-center ">
                    <p className="text-[27px] w-[90px] font-bold text-black ml-20">$LUMO</p>
                    <div className="h-[50px] w-[5px] bg-gradient-to-b from-blue-500 to-green-300 rounded-sm"></div>
                    <div className="h-[50px] w-[180px] flex justify-center flex-col mr-15">
                      <p className="text-[18px] font-normal text-black">48 Tokens</p>
                      <p className="text-[16px] font-bold text-black">001QSUB63X</p>
                    </div>
                  </div>
                  <div className="h-21 w-full flex flex-row justify-between items-center">
                    <p className="text-[27px] w-[90px] font-bold text-black ml-20">$SOVA</p>
                    <div className="h-[50px] w-[5px] bg-gradient-to-b from-red-600 to-orange-200 rounded-sm"></div>
                    <div className="h-[50px] w-[180px] flex justify-center flex-col mr-15">
                      <p className="text-[18px] font-normal text-black">105 Tokens</p>
                      <p className="text-[16px] font-bold text-black">9O16HTS77Z</p>
                    </div>
                  </div>
                  <div className="h-21 w-full flex flex-row justify-between items-center ">
                    <p className="text-[27px] w-[90px] font-bold text-black ml-20">$PEXA</p>
                    <div className="h-[50px] w-[5px] bg-gradient-to-b from-pink-500 to-yellow-200 rounded-sm"></div>
                    <div className="h-[50px] w-[180px] flex justify-center flex-col mr-15">
                      <p className="text-[18px] font-normal text-black">9 Tokens</p>
                      <p className="text-[16px] font-bold text-black">81PPS5WOW4</p>
                    </div>
                  </div>
                  <div className="h-21 w-full flex flex-row justify-between items-center">
                    <p className="text-[27px] w-[90px] font-bold text-black ml-20">$DOG</p>
                    <div className="h-[50px] w-[5px] bg-gradient-to-b from-orange-950 to-gray-400 rounded-sm"></div>
                    <div className="h-[50px] w-[180px] flex justify-center flex-col mr-15">
                      <p className="text-[18px] font-normal text-black">56 Tokens</p>
                      <p className="text-[16px] font-bold text-black">L0SER71F9A</p>
                    </div>
                  </div>
                  {/*Separation Box*/}
                  <div className="h-10 w-full"></div>
                  {/*the transaction during the second date*/}
                  <div className="h-16 w-full flex justify-center items-center">
                    <p className="text-[24px] font-bold text-gray-500">Jul 7,2021</p>
                  </div>
                  <div className="h-21 w-full flex flex-row justify-between items-center ">
                    <p className="text-[27px] w-[90px] font-bold text-black ml-20">$LUMO</p>
                    <div className="h-[50px] w-[5px] bg-gradient-to-b from-blue-500 to-green-300 rounded-sm"></div>
                    <div className="h-[50px] w-[180px] flex justify-center flex-col mr-15">
                      <p className="text-[18px] font-normal text-black">48 Tokens</p>
                      <p className="text-[16px] font-bold text-black">001QSUB63X</p>
                    </div>
                  </div>
                  <div className="h-21 w-full flex flex-row justify-between items-center">
                    <p className="text-[27px] w-[90px] font-bold text-black ml-20">$SOVA</p>
                    <div className="h-[50px] w-[5px] bg-gradient-to-b from-red-600 to-orange-200 rounded-sm"></div>
                    <div className="h-[50px] w-[180px] flex justify-center flex-col mr-15">
                      <p className="text-[18px] font-normal text-black">105 Tokens</p>
                      <p className="text-[16px] font-bold text-black">9O16HTS77Z</p>
                    </div>
                  </div>
                  <div className="h-21 w-full flex flex-row justify-between items-center ">
                    <p className="text-[27px] w-[90px] font-bold text-black ml-20">$PEXA</p>
                    <div className="h-[50px] w-[5px] bg-gradient-to-b from-pink-500 to-yellow-200 rounded-sm"></div>
                    <div className="h-[50px] w-[180px] flex justify-center flex-col mr-15">
                      <p className="text-[18px] font-normal text-black">9 Tokens</p>
                      <p className="text-[16px] font-bold text-black">81PPS5WOW4</p>
                    </div>
                  </div>
                  <div className="h-21 w-full flex flex-row justify-between items-center">
                    <p className="text-[27px] w-[90px] font-bold text-black ml-20">$DOG</p>
                    <div className="h-[50px] w-[5px] bg-gradient-to-b from-orange-950 to-gray-400 rounded-sm"></div>
                    <div className="h-[50px] w-[180px] flex justify-center flex-col mr-15">
                      <p className="text-[18px] font-normal text-black">56 Tokens</p>
                      <p className="text-[16px] font-bold text-black">L0SER71F9A</p>
                    </div>
                  </div>
                  <ScrollBar orientation="vertical" className="hidden" />
                </ScrollArea>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  )
}

export default Page
