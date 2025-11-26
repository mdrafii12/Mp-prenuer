import React, { useEffect, useState } from "react";
import { db, auth } from "../firebase";
import {
  collection,
  query,
  where,
  onSnapshot,
  orderBy,
  serverTimestamp,
  doc,
  setDoc,
  getDocs,
} from "firebase/firestore";
import { Link, useNavigate } from "react-router-dom";

export default function ChatList() {
  const [threads, setThreads] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = auth.currentUser;
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      setThreads([]);
      setLoading(false);
      return;
    }

    const q = query(
      collection(db, "chats"),
      where("members", "array-contains", user.uid),
      orderBy("updatedAt", "desc")
    );

    const unsub = onSnapshot(q, (snap) => {
      const arr = [];
      snap.forEach((d) => arr.push({ id: d.id, ...d.data() }));
      setThreads(arr);
      setLoading(false);
    });

    return () => unsub();
  }, []);

  // Create or navigate to chat between current user and targetUid
  const openChatWith = async (targetUid, targetName, targetPhoto) => {
    if (!user) {
      alert("Please login to message.");
      return;
    }

    // Search for existing chat between the two uids
    const q = query(
      collection(db, "chats"),
      where("members", "array-contains", user.uid)
    );

    const snap = await getDocs(q);

    // try find existing chat containing exactly the two members
    let existing = null;
    snap.forEach((docSnap) => {
      const data = docSnap.data();
      const members = data.members || [];
      if (
        members.includes(user.uid) &&
        members.includes(targetUid) &&
        members.length === 2
      ) {
        existing = { id: docSnap.id, ...data };
      }
    });

    if (existing) {
      navigate(`/chat/${existing.id}`);
      return;
    }

    // create new chat
    const chatId = `${user.uid}_${targetUid}`; // simple deterministic id (could also use uuid)
    const chatRef = doc(db, "chats", chatId);
    await setDoc(chatRef, {
      members: [user.uid, targetUid],
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      lastMessage: null,
      // optionally store participant metadata (small snapshot)
      meta: {
        [user.uid]: { name: auth.currentUser.displayName || "", photo: auth.currentUser.photoURL || "" },
        [targetUid]: { name: targetName || "", photo: targetPhoto || "" },
      },
    });

    navigate(`/chat/${chatId}`);
  };

  if (loading) {
    return <div className="py-20 text-center text-gray-400">Loading chats…</div>;
  }

  return (
    <div className="min-h-screen bg-black text-white px-6 md:px-24 py-12">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl font-semibold mb-3">Messages</h2>
        <p className="text-gray-500 mb-6">Conversations with creators and friends.</p>

        {threads.length === 0 && (
          <div className="text-gray-500 py-12 text-center">
            No conversations yet. Start one by visiting a profile.
            <div className="mt-6">
              <button className="px-4 py-2 rounded-md bg-white text-black" onClick={() => navigate("/connections")}>Find people</button>
            </div>
          </div>
        )}

        <div className="space-y-4">
          {threads.map((t) => {
            const otherUid = t.members.find((m) => m !== user.uid);
            const last = t.lastMessage;
            const meta = t.meta || {};
            const otherMeta = meta[otherUid] || {};
            return (
              <Link key={t.id} to={`/chat/${t.id}`} className="block">
                <div className="flex items-center gap-4 p-4 rounded-xl hover:bg-white/5 transition">
                  <div className="w-12 h-12 rounded-full bg-gray-800 flex items-center justify-center text-xl font-semibold overflow-hidden">
                    {otherMeta.photo ? (
                      <img src={otherMeta.photo} alt="avatar" className="w-full h-full object-cover"/>
                    ) : (otherMeta.name ? otherMeta.name.charAt(0) : "U")}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <div className="truncate">
                        <div className="font-medium">{otherMeta.name || otherUid}</div>
                        <div className="text-xs text-gray-400 truncate">
                          {last ? (last.type === "text" ? last.text : "📷 Image") : "No messages yet"}
                        </div>
                      </div>
                      <div className="text-xs text-gray-500 ml-3">{last?.createdAt ? new Date(last.createdAt.toMillis()).toLocaleTimeString() : ""}</div>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
