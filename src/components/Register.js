import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth, db, storage } from "../firebase";
import { doc, setDoc } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { FiEye, FiEyeOff } from "react-icons/fi";

function Register() {
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [username, setUsername] = useState("");
  const [role, setRole] = useState("");
  const [bio, setBio] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [photo, setPhoto] = useState(null);

  const handleRegister = async () => {
    if (!fullName || !email || !password || !username) {
      alert("Please fill all required fields");
      return;
    }

    try {
      // ✅ Create Firebase User
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      const user = userCredential.user;
      let photoURL = "";

      // ✅ Upload Profile Photo (if selected)
      if (photo) {
        const storageRef = ref(storage, `profilePhotos/${user.uid}`);
        await uploadBytes(storageRef, photo);
        photoURL = await getDownloadURL(storageRef);
      }

      // ✅ Save User Data in Firestore
      await setDoc(doc(db, "users", user.uid), {
        uid: user.uid,
        fullName,
        username,
        email,
        role,
        bio,
        profilePhoto: photoURL,
        createdAt: Date.now(),
      });

      // ✅ Redirect to Profile Page
      navigate(`/profile/${user.uid}`);

    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center px-6">
      <div className="w-full max-w-md bg-[#0f0f0f] border border-white/10 rounded-3xl p-10 space-y-8 shadow-[0_0_80px_rgba(255,255,255,0.04)]">
        
        <h1 className="text-5xl font-semibold tracking-tight">
          Create Account
        </h1>

        {/* FULL NAME */}
        <div className="space-y-1">
          <label className="text-sm text-gray-300">Full Name*</label>
          <input
            type="text"
            className="w-full bg-[#1a1a1a] border border-white/15 rounded-xl px-4 py-3 text-sm text-white"
            placeholder="Your name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />
        </div>

        {/* USERNAME */}
        <div className="space-y-1">
          <label className="text-sm text-gray-300">Username*</label>
          <input
            type="text"
            className="w-full bg-[#1a1a1a] border border-white/15 rounded-xl px-4 py-3 text-sm text-white"
            placeholder="@username"
            value={username}
            onChange={(e) => setUsername(e.target.value.toLowerCase())}
          />
        </div>

        {/* ROLE */}
        <div className="space-y-1">
          <label className="text-sm text-gray-300">Role</label>
          <select
            className="w-full bg-[#1a1a1a] border border-white/15 rounded-xl px-4 py-3 text-sm text-white"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="">Select Role</option>
            <option value="Student">Student</option>
            <option value="Founder">Founder</option>
            <option value="Developer">Developer</option>
            <option value="Creator">Creator</option>
            <option value="Entrepreneur">Entrepreneur</option>
          </select>
        </div>

        {/* BIO */}
        <div className="space-y-1">
          <label className="text-sm text-gray-300">Bio</label>
          <textarea
            className="w-full bg-[#1a1a1a] border border-white/15 rounded-xl px-4 py-3 text-sm text-white h-20 resize-none"
            placeholder="Tell something about yourself..."
            value={bio}
            onChange={(e) => setBio(e.target.value)}
          />
        </div>

        {/* PROFILE PHOTO */}
        <div className="space-y-1">
          <label className="text-sm text-gray-300">Profile Photo</label>
          <input
            type="file"
            accept="image/*"
            className="text-gray-400 text-xs"
            onChange={(e) => setPhoto(e.target.files[0])}
          />
        </div>

        {/* EMAIL */}
        <div className="space-y-1">
          <label className="text-sm text-gray-300">Email*</label>
          <input
            type="email"
            className="w-full bg-[#1a1a1a] border border-white/15 rounded-xl px-4 py-3 text-sm text-white"
            placeholder="you@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        {/* PASSWORD */}
        <div className="space-y-1 relative">
          <label className="text-sm text-gray-300">Password*</label>
          <input
            type={showPass ? "text" : "password"}
            className="w-full bg-[#1a1a1a] border border-white/15 rounded-xl px-4 py-3 text-sm text-white"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            type="button"
            onClick={() => setShowPass(!showPass)}
            className="absolute right-4 top-10 text-gray-400 hover:text-white"
          >
            {showPass ? <FiEyeOff size={18} /> : <FiEye size={18} />}
          </button>
        </div>

        {/* REGISTER BUTTON */}
        <button
          onClick={handleRegister}
          className="w-full py-3 bg-white text-black rounded-xl font-semibold hover:bg-gray-200 shadow-lg"
        >
          Register
        </button>

        {/* SWITCH */}
        <p className="text-xs text-gray-400 text-center">
          Already have an account?{" "}
          <button
            type="button"
            onClick={() => navigate("/login")}
            className="text-white underline hover:opacity-80"
          >
            Login
          </button>
        </p>
      </div>
    </div>
  );
}

export default Register;
