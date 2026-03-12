"use client"
import Sidebar from "./Components/Sidebar";
import ChatHead from "./Components/ChatHead";
import ChatBody from "./Components/ChatBody";
import ChatInput from "./Components/ChatInput";


export default function Home() {
 
  return (
    <>
    <div className="h-screen w-screen bg-[#1f1f3a] text-white font-sans overflow-y-auto overflow-x-hidden box-border">
      {/* Main layout with sidebar + chat column */}
      <div className="h-full flex">
        {/* Sidebar */}
        <div className="w-64 flex-shrink-0 border-r border-gray-700">
          <Sidebar />
        </div>

        {/* Chat column */}
        <div className="flex-1 flex flex-col ">
          <ChatHead />
          <ChatBody />
          <ChatInput />
        </div>
      </div>
    </div>
    </>
  );}
