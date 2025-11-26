import React, { useEffect, useRef, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { db, auth, storage } from "../firebase";
import {
  doc,
  onSnapshot,
  collection,
  query,
  orderBy,
  addDoc,
  serverTimestamp,
  updateDoc,
  getDoc,
  setDoc,
} from "firebase/firestore";
import ChatMessage from "./ChatMessage";
import ChatInput from "./ChatInput";

export default function ChatRoom() {
  const { chatId } = useParams();
  const navigate = useNavigate();
  const [chat, setChat] = useState(null);
  const [messages, setMessages] = useState([]);
  const [typing, setTyping] = useState({});
  const [loading, setLoading] = useState(true);
  const user = auth.currentUser;
  const messagesRef = useRef(null);

  useEffect(() => {
    if (!chatId) return;
    const chatRef = doc(db, "chats", chatId);

    // real-time chat doc
    const unsubChat = onSnapshot(chatRef, (snap) => {
      if (!snap.exists()) {
        setChat(null);
        return;
      }
      setChat({ id: snap.id, ...snap.data() });
      setLoading(false);
    });

    // messages listener
    const msgsQ = query(collection(chatRef, "messages"), orderBy("createdAt", "asc"));
    const unsubMsgs = onSnapshot(msgsQ, (snap) => {
      const arr = [];
      snap.forEach((d) => arr.push({ id: d.id, ...d.data() }));
      setMessages(arr);
      // scroll to bottom
      setTimeout(() => messagesRef.current?.scrollTo({ top: messagesRef.current.scrollHeight, behavior: "smooth" }), 50);
    });

    return () => {
      unsubChat();
      unsubMsgs();
    };
  }, [chatId]);

  // mark messages seen when reading
  useEffect(() => {
    if (!chatId || !user || messages.length === 0) return;

    // mark seen: update chat.lastSeen map or set seenBy on each message
    const batchMark = async () => {
      // we will update chat doc's seen map for simplicity
      const chatRef = doc(db, "chats", chatId);
      await updateDoc(chatRef, {
        [`seen.${user.uid}`]: serverTimestamp(),
      });
    };
    batchMark().catch(console.error);
  }, [messages, chatId, user]);

  const handleSend = async ({ text, fileUrl, type = "text" }) => {
    if (!user) {
      alert("Login to send messages.");
      return;
    }
    const chatRef = doc(db, "chats", chatId);
    // add message to subcollection
    await addDoc(collection(chatRef, "messages"), {
      text: text || null,
      type,
      fileUrl: fileUrl || null,
      from: user.uid,
      createdAt: serverTimestamp(),
      seenBy: { [user.uid]: serverTimestamp() },
    });

    // update lastMessage / updatedAt in chat doc
    await updateDoc(chatRef, {
      lastMessage: {
        text: text ? text.slice(0, 200) : (type === "image" ? "📷 Image" : ""),
        from: user.uid,
        createdAt: serverTimestamp(),
        type,
      },
      updatedAt: serverTimestamp(),
    });
  };

  if (loading) {
    return <div className="py-20 text-center text-gray-400">Loading chat…</div>;
  }

  if (!chat) {
    return <div className="py-20 text-center text-gray-400">Chat not found.</div>;
  }

  const otherUid = chat.members?.find((m) => m !== user?.uid);
  const otherMeta = chat.meta?.[otherUid] || {};

  return (
    <div className="min-h-screen bg-black text-white px-6 md:px-24 py-12 flex flex-col">
      <div className="max-w-3xl mx-auto w-full flex-1 flex flex-col bg-black/30 rounded-2xl overflow-hidden">
        {/* header */}
        <div className="flex items-center gap-4 p-4 border-b border-white/6">
          <button onClick={() => navigate(-1)} className="text-gray-300">Back</button>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-gray-800 overflow-hidden">
              {otherMeta.photo ? <img src={otherMeta.photo} alt="o" className="w-full h-full object-cover" /> : <div className="flex items-center justify-center h-full text-xl">{otherMeta.name?.charAt(0) || "U"}</div>}
            </div>
            <div>
              <div className="font-medium">{otherMeta.name || otherUid}</div>
              <div className="text-xs text-gray-500">
                {chat?.seen?.[otherUid] ? "Last seen recently" : "Online"}
              </div>
            </div>
          </div>
        </div>

        {/* messages */}
        <div ref={messagesRef} className="flex-1 overflow-auto px-4 py-6 space-y-4">
          {messages.map((m) => (
            <ChatMessage key={m.id} message={m} isOwn={m.from === user.uid} />
          ))}
        </div>

        {/* typing/compose */}
        <div className="p-4 border-t border-white/6">
          <ChatInput chatId={chatId} onSend={handleSend} />
        </div>
      </div>
    </div>
  );
}
