import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import api from "../../services/chatService";

import {
  updateForm,
  undoLastChange,
} from "../../redux/interactionSlice";

import type {
  RootState,
  AppDispatch,
} from "../../redux/store";

import {
  addMessage,
} from "../../redux/chatSlice";

import MessageBubble from "./MessageBubble";

function ChatPanel() {
  const dispatch =
    useDispatch<AppDispatch>();

  const messages = useSelector(
    (state: RootState) =>
      state.chat.messages
  );

  const interaction = useSelector(
    (state: RootState) =>
      state.interaction
  );

  const [input, setInput] =
    useState("");

  const handleSend = async () => {
    if (!input.trim()) return;

    dispatch(
      addMessage({
        role: "user",
        content: input,
      })
    );

    const lower =
      input.toLowerCase();

    if (lower.includes("undo")) {
      dispatch(
        undoLastChange()
      );

      dispatch(
        addMessage({
          role: "assistant",
          content:
            "↩️ Last change undone.",
        })
      );

      setInput("");
      return;
    }

    const {
      history,
      ...formData
    } = interaction;

    try {
      const res = await api.post(
        "/chat",
        {
          message: input,
          form_data: formData,
        }
      );

      dispatch(
        updateForm(
          res.data.result
        )
      );

      dispatch(
        addMessage({
          role: "assistant",
          content:
            res.data.response,
        })
      );
    } catch (err) {
      dispatch(
        addMessage({
          role: "assistant",
          content:
            "Something went wrong.",
        })
      );
    }

    setInput("");
  };

  return (
    <div className="bg-white rounded-3xl shadow h-full flex flex-col">
      <div className="p-5 border-b">
        <h2 className="text-2xl font-bold">
          🤖 AI Assistant
        </h2>

        <p className="text-slate-500 mt-1">
          Log interaction details via chat
        </p>
      </div>

      <div className="flex-1 overflow-auto p-5 space-y-4">
        {messages.map(
          (message, index) => (
            <MessageBubble
              key={index}
              role={message.role}
              content={
                message.content
              }
            />
          )
        )}
      </div>

      <div className="border-t p-5">
        <div className="flex gap-3">
          <input
            value={input}
            onChange={(e) =>
              setInput(
                e.target.value
              )
            }
            placeholder="Describe interaction..."
            className="
              flex-1
              border
              rounded-xl
              p-3
            "
          />

          <button
            onClick={handleSend}
            className="
              bg-blue-600
              text-white
              px-5
              rounded-xl
            "
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}

export default ChatPanel;