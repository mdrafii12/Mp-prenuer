import React, { useEffect, useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import { AnimatePresence } from "framer-motion";

import { initSmoothScroll } from "./smoothScroll";

import Sidebar from "./components/Sidebar";
import Home from "./components/Home";
import Explore from "./components/Explore";
import Connections from "./components/Connections";
import Community from "./components/Community";
import Profile from "./components/Profile";
import Login from "./components/Login";
import Register from "./components/Register";
  import ChatList from "./components/ChatList";
  import ChatRoom from "./components/ChatRoom";
import UserProfile from "./components/UserProfile";

import PageTransition from "./components/PageTransition";
import CustomCursor from "./components/CustomCursor";
import CinematicIntro from "./components/CinematicIntro";
import Live from "./components/Live";
import WatchLive from "./components/WatchLive";
import HostLive from "./components/HostLive";



// 🎬 Animated Routes Wrapper
function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="sync">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <PageTransition>
              <Home />
            </PageTransition>
          }
        />

        <Route
          path="/explore"
          element={
            <PageTransition>
              <Explore />
            </PageTransition>
          }
        />

        <Route
          path="/connections"
          element={
            <PageTransition>
              <Connections />
            </PageTransition>
          }
        />

        <Route
          path="/community"
          element={
            <PageTransition>
              <Community />
            </PageTransition>
          }
        />

        {/* 🔥 Your Own Profile */}
        <Route
          path="/profile"
          element={
            <PageTransition>
              <Profile />
            </PageTransition>
          }
        />

        {/* 🔥 Visiting Someone Else Profile */}
        <Route
          path="/profile/:uid"
          element={
            <PageTransition>
              <UserProfile />
            </PageTransition>
          }
        />

        <Route
          path="/login"
          element={
            <PageTransition>
              <Login />
            </PageTransition>
          }
        />

        <Route
          path="/register"
          element={
            <PageTransition>
              <Register />
            </PageTransition>
          }
        />

        <Route
          path="/live"
          element={
            <PageTransition>
              <Live />
            </PageTransition>
          }
        />

        <Route path="/live/host" element={<HostLive />} />
<Route path="/watch-live/:id" element={<WatchLive />} />
<Route path="/chat" element={<ChatList />} />
<Route path="/chat/:chatId" element={<ChatRoom />} />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  const [introDone, setIntroDone] = useState(false);

  useEffect(() => {
    const lenis = initSmoothScroll();
    return () => lenis?.destroy?.();
  }, []);

  return (
    <Router>
      {/* Global cursor */}
      <CustomCursor />

      <AnimatePresence mode="wait">
        {!introDone ? (
          <CinematicIntro onFinish={() => setIntroDone(true)} />
        ) : (
          <div className="flex bg-black text-white min-h-screen w-screen overflow-hidden">
            {/* LEFT SIDEBAR */}
            <Sidebar />

            {/* MAIN CONTENT */}
            <main className="flex-1 md:ml-[6rem]">
              <AnimatedRoutes />
            </main>
          </div>
        )}
      </AnimatePresence>
    </Router>
  );
}

export default App;
