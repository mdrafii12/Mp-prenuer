import React, { useEffect, useState, useLayoutEffect, useRef } from "react";
import { auth, db } from "../firebase";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { gsap } from "gsap";
import { useParams, useNavigate } from "react-router-dom";

function Profile() {
  const { uid } = useParams(); // user ID from URL
  const navigate = useNavigate();

  const [profile, setProfile] = useState({
    fullName: "",
    email: "",
    bio: "",
    role: "",
    profilePhoto: "",
  });

  const [loading, setLoading] = useState(true);
  const cardRef = useRef(null);

  const isOwner = auth.currentUser?.uid === uid;

  // ⭐ Animation
  useLayoutEffect(() => {
    if (cardRef.current) {
      gsap.from(cardRef.current, {
        opacity: 0,
        y: 40,
        duration: 0.8,
        ease: "power3.out",
      });
    }
  }, []);

  // ⭐ Fetch user profile from Firestore
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const docRef = doc(db, "users", uid);
        const snap = await getDoc(docRef);

        if (snap.exists()) {
          setProfile({
            fullName: snap.data().fullName || "",
            email: snap.data().email || "",
            bio: snap.data().bio || "",
            role: snap.data().role || "",
            profilePhoto: snap.data().profilePhoto || "",
          });
        }
      } catch (error) {
        console.error("Profile load error:", error);
      }
      setLoading(false);
    };

    fetchProfile();
  }, [uid]);

  // ⭐ Save only if owner
  const handleSave = async () => {
    if (!isOwner) return;

    try {
      const docRef = doc(db, "users", uid);
      await updateDoc(docRef, {
        bio: profile.bio,
        role: profile.role,
      });
      alert("Profile updated successfully! ✅");
    } catch (err) {
      alert("Error saving profile.");
      console.error(err);
    }
  };

  // ⭐ Direct message
  const handleDM = () => {
    navigate(`/chat/${uid}`);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-400">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white flex justify-center px-6 py-24">
      <div
        ref={cardRef}
        className="w-full max-w-xl space-y-8 bg-black/30 backdrop-blur-xl p-10 rounded-2xl border border-gray-900 text-center shadow-[0_0_60px_rgba(255,255,255,0.05)]"
      >
        {/* ⭐ Profile Photo */}
        <div className="flex justify-center -mt-10">
          {profile.profilePhoto ? (
            <img
              src={profile.profilePhoto}
              alt="Profile"
              className="w-28 h-28 rounded-full object-cover shadow-xl"
            />
          ) : (
            <div className="w-28 h-28 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-4xl font-bold shadow-xl">
              {profile.fullName?.charAt(0) || "U"}
            </div>
          )}
        </div>

        {/* ⭐ Name */}
        <h1 className="text-3xl font-bold tracking-tight">
          {profile.fullName}
        </h1>

        {/* ⭐ Email */}
        <p className="text-gray-400 text-sm">{profile.email}</p>

        {/* ⭐ Role */}
        <div className="pt-4">
          <p className="text-xs text-gray-500 uppercase tracking-[0.2em] mb-1">
            Role
          </p>
          <input
            type="text"
            disabled={!isOwner}
            className="w-full bg-transparent border border-gray-700 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-white transition"
            value={profile.role}
            placeholder="e.g., Developer, Founder"
            onChange={(e) => setProfile({ ...profile, role: e.target.value })}
          />
        </div>

        {/* ⭐ Bio */}
        <div>
          <p className="text-xs text-gray-500 uppercase tracking-[0.2em] mb-1">
            Bio
          </p>
          <textarea
            disabled={!isOwner}
            className="w-full bg-transparent border border-gray-700 rounded-md px-3 py-2 text-sm h-24 resize-none focus:outline-none focus:border-white transition"
            value={profile.bio}
            placeholder="Tell something about yourself..."
            onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
          />
        </div>

        {/* ⭐ OWNER: Save Button */}
        {isOwner && (
          <button
            onClick={handleSave}
            className="w-full py-3 bg-white text-black rounded-md font-medium hover:bg-gray-200 transition"
          >
            Save Profile
          </button>
        )}

        {/* ⭐ VISITOR: Message Button */}
        {!isOwner && (
          <button
            onClick={handleDM}
            className="w-full py-3 bg-red-600 hover:bg-red-700 rounded-md font-medium transition"
          >
            Message 💬
          </button>
        )}
      </div>
    </div>
  );
}

export default Profile;
