import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

export interface Message {
  role: "user" | "assistant";
  content: string;
}

interface ChatState {
  messages: Message[];
  loading: boolean;
}

const initialState: ChatState = {
  messages: [
    {
      role: "assistant",
      content:
        'Hi! Describe your interaction, for example:\n"Today I met Dr. Smith and discussed Product X efficacy."',
    },
  ],
  loading: false,
};

const chatSlice = createSlice({
  name: "chat",
  initialState,
  reducers: {
    addMessage(
      state,
      action: PayloadAction<Message>
    ) {
      state.messages.push(action.payload);
    },

    setLoading(
      state,
      action: PayloadAction<boolean>
    ) {
      state.loading = action.payload;
    },
  },
});

export const {
  addMessage,
  setLoading,
} = chatSlice.actions;

export default chatSlice.reducer;