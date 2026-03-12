"use client";

import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { AppDispatch, RootState } from "./Store";

export type Message = {
  sender: "user" | "bot";
  text: string;
};

interface ChatState {
  messages: Message[];
  input: string;
  history: Message[][]; 
}

const initialState: ChatState = {
  messages: [],
  input: "",
  history: [],
};

const ChatSlice = createSlice({
  name: "chat",
  initialState,
  reducers: {
    setInput: (state, action: PayloadAction<string>) => {
      state.input = action.payload;
    },
    addMessage: (state, action: PayloadAction<Message>) => {
      state.messages.push(action.payload);
    },
    clearInput: (state) => {
      state.input = "";
    },
    saveConversation: (state) => {
      if (state.messages.length > 0) {
        state.history.push([...state.messages]); 
        state.messages = []; 
      }
    },
    loadConversation: (state, action: PayloadAction<number>) => {   
      const conv = state.history[action.payload];
      if (conv) state.messages = [...conv];
    },
  },
});

export const { setInput, addMessage, clearInput, saveConversation, loadConversation } =
  ChatSlice.actions;

export default ChatSlice.reducer;

export const sendMessage = () => async (dispatch: AppDispatch, getState: () => RootState) => {
  const state = getState();
  const userText = state.chat.input;
  if (!userText) return;
  dispatch(addMessage({ sender: "user", text: userText }));
  dispatch(clearInput());

  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: userText }),
    });

    const data = await res.json();

    dispatch(addMessage({ sender: "bot", text: data.reply }));
  } catch (error) {
    dispatch(addMessage({ sender: "bot", text: "Error connecting to AI." }));
  }
};