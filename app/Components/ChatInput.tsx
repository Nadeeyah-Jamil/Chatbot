"use client";

import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "../redux/Store";
import { setInput, sendMessage } from "../redux/ChatSlice";

const ChatInput = () => {
  const dispatch = useDispatch<AppDispatch>();
  const input = useSelector((state: RootState) => state.chat.input);
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && input.trim() !== "") {
      e.preventDefault(); 
      dispatch(sendMessage());
    }
  };
  return (
    <div className="mt-6 mb-4 ml-0.5 flex gap-3 items-center bg-[#1f1f3a] p-2 rounded-xl border border-gray-700 w-full">

      <input
        className=" flex-1 w-full bg-transparent text-white px-3 py-2 outline-none placeholder-gray-400"
        value={input}
        onChange={(e) => dispatch(setInput(e.target.value))}
         onKeyDown={handleKeyDown}
        placeholder="Ask me anything..."
      />

      <button
        className="px-6 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-pink-500 text-white font-medium hover:scale-105 transition"
        onClick={() => dispatch(sendMessage())}
      >
        Send
      </button>

    </div>
  );
};

export default ChatInput;