import React, { useEffect, useRef, useState } from "react";
import { db, storage, auth } from "../firebase";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { collection, addDoc, serverTimestamp, updateDoc, doc } from "firebase/firestore";

export default function ChatInput({ chatId, onSend }) {
  const [text, setText] = useState("");
  const [file, setFile] = useState(null);
  const user = auth.currentUser;
  const typingRefTimeout = useRef(null);

  useEffect(() => {
    // optional: set typing indicator in chat doc
    return () => {
      if (typingRefTimeout.current) clearTimeout(typingRefTimeout.current);
    };
  }, []);

  const handleSend = async () => {
    if (!text && !file) return;
    if (!chatId) return;

    if (file) {
      // upload file to storage then send message with fileUrl
      const storageRef = ref(storage, `chatFiles/${chatId}/${Date.now()}_${file.name}`);
      await uploadBytes(storageRef, file);
      const url = await getDownloadURL(storageRef);

      await onSend({ text: text || "", fileUrl: url, type: "image" });

      setText("");
      setFile(null);
      return;
    }

    // send text message
    await onSend({ text, type: "text" });
    setText("");
  };

  const handleTyping = async (val) => {
    setText(val);
    // simple typing indicator logic: set typing true then clear after delay
    const chatRef = doc(db, "chats", chatId);
    try {
      await updateDoc(chatRef, { [`typing.${user.uid}`]: true });
    } catch (err) {}
    if (typingRefTimeout.current) clearTimeout(typingRefTimeout.current);
    typingRefTimeout.current = setTimeout(async () => {
      try {
        await updateDoc(chatRef, { [`typing.${user.uid}`]: false });
      } catch (err) {}
    }, 1200);
  };

  return (
    <div className="flex items-center gap-3">
      <label className="cursor-pointer">
        <input type="file" accept="image/*" className="hidden" onChange={(e) => setFile(e.target.files?.[0] || null)} />
        <div className="px-3 py-2 rounded-md bg-white/5">📷</div>
      </label>

      <input
        type="text"
        value={text}
        onChange={(e) => handleTyping(e.target.value)}
        placeholder="Write a message..."
        className="flex-1 px-4 py-3 rounded-xl bg-transparent border border-white/10 focus:outline-none"
      />

      <button onClick={handleSend} className="px-4 py-3 rounded-xl bg-white text-black font-medium">Send</button>
    </div>
  );
}
