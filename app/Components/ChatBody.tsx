"use client";

import React from "react";
import { useAppSelector } from "../redux/Hooks";
import type { Message } from "../redux/ChatSlice";
import ReactMarkdown from "react-markdown";

const ChatBody = () => {
  const messages = useAppSelector((state) => state.chat.messages);

  return (
    <div className="flex-1 overflow-y-auto space-y-6 pr-3  chat-scroll ml-4">

      {messages.map((msg: Message, index: number) => (

        <div
          key={index}
          className={`flex items-start gap-3 ${
            msg.sender === "user" ? "justify-end" : ""
          }`}
        >

          {/* Bot Avatar */}
          {msg.sender !== "user" && (
            <div className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center text-white text-sm">
              🤖
            </div>
          )}

          <div
            className={`max-w-[70%] px-5 py-3 rounded-2xl text-sm break-words shadow-lg ${
              msg.sender === "user"
                ? "bg-gradient-to-r from-purple-600 to-pink-500 text-white"
                : "bg-[#2c2c54] text-gray-100"
            }`}
          >
            <div className="prose prose-sm max-w-none text-inherit">
              <ReactMarkdown
                components={{
                  ul: ({ node, ...props }) => (
                    <ul className="list-disc ml-5" {...props} />
                  ),
                  ol: ({ node, ...props }) => (
                    <ol className="list-decimal ml-5" {...props} />
                  ),
                }}
              >
                {msg.text}
              </ReactMarkdown>
            </div>
          </div>

          {msg.sender === "user" && (
            <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center text-white text-sm">
              U
            </div>
          )}

        </div>
      ))}

    </div>
  );
};

export default ChatBody;