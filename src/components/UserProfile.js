import React, { useEffect, useState, useLayoutEffect, useRef } from "react";
import { useParams } from "react-router-dom";
import { db } from "../firebase";
import { doc, getDoc } from "firebase/firestore";
import { gsap } from "gsap";

function UserProfile() {
  const { uid } = useParams();
  const [user, setUser] = useState(null);
  const cardRef = useRef(null);

  useLayoutEffect(() => {
    gsap.from(cardRef.current, {
      opacity: 0,
      y: 40,
      duration: 0.8,
      ease: "power3.out",
    });
  }, []);

  useEffect(() => {
    const fetchUser = async () => {
      const snap = await getDoc(doc(db, "users", uid));
      if (snap.exists()) {
        setUser(snap.data());
      }
    };
    fetchUser();
  }, [uid]);

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center px-6 py-20">
      <div
        ref={cardRef}
        className="w-full max-w-xl space-y-8 bg-black/30 backdrop-blur-xl p-10 rounded-2xl border border-gray-900"
      >
        {/* Avatar */}
        <div className="w-24 h-24 rounded-full bg-gray-900 mx-auto mb-4" />

        {/* Name */}
        <h1 className="text-3xl font-bold text-center">{user.fullName}</h1>

        {/* Email */}
        <p className="text-center text-gray-500 text-sm">{user.email}</p>

        {/* Role */}
        {user.role && (
          <p className="text-center text-gray-300 text-sm mt-4">
            {user.role}
          </p>
        )}

        {/* Bio */}
        {user.bio && (
          <p className="text-gray-400 text-sm leading-relaxed text-center mt-6">
            {user.bio}
          </p>
        )}
      </div>
    </div>
  );
}

export default UserProfile;
