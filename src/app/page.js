"use client"
import RecentJobs from "@/components/RecentJobs";
import { useRouter } from "next/navigation";
import { useState } from "react";


export default function Home() {
    const [showAll, setShowAll] = useState(false);
    const router=useRouter();
  return (
    <div className=" min-h-screen   bg-white font-sans dark:bg-black ">
       <div className="container mx-auto px-4 py-16">
        <div className="flex justify-between items-center mb-6">
        <h3 className="text-4xl font-semibold text-gray-800">Recent Jobs Available</h3>
         <button  onClick={() => {setShowAll(!showAll); router.push("/")}} className="text-emerald-600 text-sm cursor-pointer">View all</button>
       </div>
       <RecentJobs showAll={showAll}></RecentJobs>
       </div>
      
    </div>
  );
}
