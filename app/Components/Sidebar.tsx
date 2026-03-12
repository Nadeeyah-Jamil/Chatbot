"use client";

import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "../redux/Store";
import { loadConversation, saveConversation } from "../redux/ChatSlice";

const Sidebar = () => {
  const history = useSelector((state: RootState) => state.chat.history);
  const dispatch = useDispatch<AppDispatch>();

  return (
    <div className="flex flex-col gap-4 p-4 h-full  bg-[#1f1f3a] border-r border-gray-700 rounded-r-xl overflow-y-auto overflow-x-hidden">

      <div className="flex flex-row gap-5 justify-center items-center">
        <div className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center text-white text-sm">
          🤖
        </div>
        <h1 className="text-white font-semibold text-lg border-gray-600 pb-2 text-center">
          Chat With AI
        </h1>
      </div>


      <button
        className="px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-pink-500 text-white font-medium hover:scale-105 transition"
        onClick={() => dispatch(saveConversation())}
      >
        New Chat
      </button>

     
      <h2 className="text-white font-semibold text-lg border-b border-gray-600 pb-2">
        Chat History
      </h2>

      <ul className="flex-1 overflow-y-auto overflow-x-hidden chat-scroll">
        {history.length === 0 && (
          <li className="text-gray-400 text-sm mt-2">No previous chats</li>
        )}
        {history.map((conv, idx) => (
          <li
            key={idx}
            className="cursor-pointer p-2 mb-2 bg-[#2a2a4b] text-white rounded-lg hover:bg-[#3b3b6b] transition break-words"
            onClick={() => dispatch(loadConversation(idx))}
          >
            {conv[0]?.text.slice(0, 30) || `Chat ${idx + 1}`}...
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Sidebar;