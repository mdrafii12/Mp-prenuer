import React from "react";
import { auth } from "../firebase";

export default function ChatMessage({ message, isOwn }) {
  const time = message.createdAt ? (typeof message.createdAt.toDate === "function" ? message.createdAt.toDate() : new Date(message.createdAt)) : null;

  return (
    <div className={`flex ${isOwn ? "justify-end" : "justify-start"}`}>
      <div className={`max-w-[70%] p-3 rounded-xl ${isOwn ? "bg-white text-black" : "bg-white/6 text-white"} shadow-sm`}>
        {message.type === "image" && message.fileUrl ? (
          <img src={message.fileUrl} alt="img" className="w-full h-auto rounded-md mb-2 object-cover" />
        ) : null}

        {message.text && <div className="text-sm">{message.text}</div>}

        <div className="text-[10px] text-gray-400 mt-2 text-right">
          {time ? time.toLocaleTimeString() : ""}
        </div>
      </div>
    </div>
  );
}
