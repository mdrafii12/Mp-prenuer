import React, {
  useLayoutEffect,
  useRef,
  useState,
  useEffect,
} from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { db, auth } from "../firebase";
import {
  collection,
  getDocs,
  addDoc,
} from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import useAutoPageScroll from "../hooks/useAutoPageScroll";

gsap.registerPlugin(ScrollTrigger);

function Connections() {
  const cardsRef = useRef([]);
  const titleRef = useRef(null);
  const navigate = useNavigate();

  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  useAutoPageScroll("/Community");

  // ✅ Fetch users (NO LOGIN REQUIRED)
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const usersSnap = await getDocs(collection(db, "users"));
        const users = [];
        usersSnap.forEach((docSnap) => {
          users.push({
            uid: docSnap.id,
            ...docSnap.data(),
          });
        });

        setProfiles(users);
      } catch (err) {
        console.error(err);
      }

      setLoading(false);
    };

    fetchUsers();
  }, []);

  // ✅ GSAP Animations
  useLayoutEffect(() => {
    if (!profiles.length) return;

    gsap.from(cardsRef.current, {
      opacity: 0,
      y: 60,
      duration: 1,
      ease: "power3.out",
      stagger: 0.12,
      scrollTrigger: {
        trigger: cardsRef.current[0],
        start: "top 85%",
      },
    });
  }, [profiles]);

  // ✅ Connect Handler
  const handleConnect = async (targetUid) => {
    const user = auth.currentUser;

    if (!user) {
      alert("Please log in to connect.");
      return;
    }

    await addDoc(collection(db, "connections"), {
      from: user.uid,
      to: targetUid,
      status: "pending",
      createdAt: Date.now(),
    });

    alert("Connection request sent ✅");
  };

  // ✅ Search Filter
  const filteredProfiles = profiles.filter((p) =>
    p.fullName?.toLowerCase().includes(search)
  );

  // ✅ Loading Screen
  if (loading) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <p className="text-gray-500 text-sm">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white px-6 md:px-24 py-32 space-y-16 overflow-y-auto">

      {/* ✅ HEADER */}
      <div className="space-y-4 text-center md:text-left">
        <p className="uppercase text-[11px] tracking-[0.3em] text-red-500">
          Connections
        </p>

        <h1
          ref={titleRef}
          className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[0.9]"
        >
          Meet. Connect.
          <br className="hidden md:block" /> Build Your Network.
        </h1>

        <p className="text-gray-400 text-sm md:text-lg max-w-xl">
          Discover ambitious creators, founders, and learners.
        </p>
      </div>

      {/* ✅ SEARCH BAR */}
      <div className="w-full max-w-md mx-auto">
        <input
          type="text"
          placeholder="Search people..."
          onChange={(e) => setSearch(e.target.value.toLowerCase())}
          className="w-full py-3 px-4 rounded-xl bg-black/40 border border-white/10 text-white text-sm focus:border-red-500 focus:outline-none placeholder-gray-500 transition"
        />
      </div>

      {/* ✅ PROFILE GRID */}
      <div className="grid gap-10 md:grid-cols-3">
        {filteredProfiles.map((p, i) => (
          <div
            key={p.uid || i}
            ref={(el) => (cardsRef.current[i] = el)}
            className="border border-white/10 rounded-2xl p-8 text-center bg-white/5 hover:bg-white/10 hover:scale-[1.04] transition-all duration-300 cursor-pointer backdrop-blur-xl shadow-[0_0_20px_rgba(255,255,255,0.05)]"
            onClick={() => navigate(`/profile/${p.uid}`)}
          >
            {/* ✅ Avatar */}
            <div className="relative w-20 h-20 mx-auto mb-4">
              <div className="w-full h-full rounded-full bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center text-xl font-bold text-white shadow-lg">
                {p.fullName?.charAt(0) || "U"}
              </div>
            </div>

            {/* ✅ Name */}
            <h3 className="text-lg font-semibold">{p.fullName}</h3>

            {/* ✅ Email */}
            <p className="text-xs text-gray-400 mb-5">{p.email}</p>

            {/* ✅ Connect Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleConnect(p.uid);
              }}
              className="w-full py-2 rounded-xl text-xs font-medium bg-red-600 hover:bg-red-700 text-white transition"
            >
              Connect
            </button>
          </div>
        ))}
      </div>

      {/* ✅ EMPTY STATE */}
      {filteredProfiles.length === 0 && (
        <div className="text-center text-gray-500 py-20">
          <p>No users found 🔍</p>
        </div>
      )}
    </div>
  );
}

export default Connections;
