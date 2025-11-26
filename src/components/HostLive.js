import React, { useRef, useState, useEffect } from "react";
import { doc, setDoc, updateDoc, onSnapshot, collection, addDoc } from "firebase/firestore";
import { db, auth } from "../firebase";
import { v4 as uuidv4 } from "uuid";
import { FiArrowLeft } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

const configuration = {
  iceServers: [
    { urls: "stun:stun.l.google.com:19302" },
    // Add TURN servers here in production for better connectivity
    // { urls: "turn:your.turn.server:3478", username: "...", credential: "..." }
  ],
};

export default function HostLive() {
  const localVideoRef = useRef(null);
  const pcRef = useRef(null);
  const streamRef = useRef(null);
  const [streamId, setStreamId] = useState(null);
  const [isLive, setIsLive] = useState(false);
  const navigate = useNavigate();

  // start capturing camera+mic and create offer
  const start = async () => {
    try {
      // Get media
      const localStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user", width: 720, height: 1280 },
        audio: true,
      });
      streamRef.current = localStream;
      if (localVideoRef.current) localVideoRef.current.srcObject = localStream;

      // Create RTCPeerConnection
      const pc = new RTCPeerConnection(configuration);
      pcRef.current = pc;

      // Add tracks to the peer connection
      localStream.getTracks().forEach((track) => pc.addTrack(track, localStream));

      // Collect host ICE candidates and store in Firestore (handler attached after doc creation)

      // OPTIONAL: On connection state change — useful for debugging
      pc.onconnectionstatechange = () => {
        console.log("PC connectionState:", pc.connectionState);
      };

      // Create a Firestore doc for this stream
      const streamDocId = uuidv4();
      setStreamId(streamDocId);

      // Create offer
      const offer = await pc.createOffer();
      await pc.setLocalDescription(offer);

      // Save offer to Firestore
      const streamDocRef = doc(db, "streams", streamDocId);
      await setDoc(streamDocRef, {
        hostUid: auth.currentUser?.uid || null,
        createdAt: Date.now(),
        offer: {
          type: offer.type,
          sdp: offer.sdp,
        },
        status: "waiting",
      });

      // Now attach onicecandidate to push ICEs to Firestore
      pc.onicecandidate = async (event) => {
        if (event.candidate) {
          try {
            await addDoc(collection(streamDocRef, "hostCandidates"), event.candidate.toJSON());
          } catch (err) {
            console.warn("Failed to add host candidate", err);
          }
        }
      };

      // Listen for answer (viewer will write answer)
      const unsub = onSnapshot(streamDocRef, (snap) => {
        const data = snap.data();
        if (!data) return;
        if (data.answer && !pc.currentRemoteDescription) {
          const answer = data.answer;
          const remoteDesc = new RTCSessionDescription(answer);
          pc.setRemoteDescription(remoteDesc).catch((e) => console.error(e));
          // update status
          updateDoc(streamDocRef, { status: "live" }).catch(() => {});
          setIsLive(true);
        }
      });

      // Listen for viewer ICE candidates and add them
      const viewerCandRef = collection(streamDocRef, "viewerCandidates");
      const unsubViewer = onSnapshot(viewerCandRef, (snap) => {
        snap.docChanges().forEach((change) => {
          if (change.type === "added") {
            const cand = change.doc.data();
            pc.addIceCandidate(new RTCIceCandidate(cand)).catch(console.error);
          }
        });
      });

      // store unsubscribe fns so we can clean later
      pc._cleanup = async () => {
        unsub && unsub();
        unsubViewer && unsubViewer();
      };

      setIsLive(true);
    } catch (err) {
      console.error("Start error:", err);
      alert("Failed to start camera or create stream. Check permissions.");
    }
  };

  // stop and cleanup
  const stop = async () => {
    try {
      if (pcRef.current) {
        // Close connection
        pcRef.current.close();
        if (pcRef.current._cleanup) await pcRef.current._cleanup();
      }

      // Stop tracks
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
      }

      // Update Firestore stream doc to mark ended
      if (streamId) {
        try {
          await updateDoc(doc(db, "streams", streamId), { status: "ended", endedAt: Date.now() });
        } catch (e) {}
      }
    } catch (e) {
      console.error("Stop error", e);
    } finally {
      setIsLive(false);
      setStreamId(null);
      pcRef.current = null;
      streamRef.current = null;
      if (localVideoRef.current) localVideoRef.current.srcObject = null;
      navigate(-1); // optionally go back
    }
  };

  // cleanup on unmount
  useEffect(() => {
    return () => {
      if (pcRef.current && pcRef.current._cleanup) pcRef.current._cleanup();
      if (streamRef.current) streamRef.current.getTracks().forEach((t) => t.stop());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="w-full h-screen bg-black text-white flex flex-col">
      <div className="flex items-center gap-3 p-4 border-b border-white/10 bg-black/80 z-50">
        <button onClick={() => navigate(-1)} className="text-white/70 hover:text-white">
          <FiArrowLeft size={22} />
        </button>
        <h1 className="text-lg font-semibold">Host Live</h1>
      </div>

      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <div className="bg-white/5 rounded-2xl p-4 text-center">
            <div className="mb-4">
              <video ref={localVideoRef} autoPlay muted playsInline className="w-full aspect-[9/16] rounded-xl object-cover bg-black" />
            </div>

            {!isLive ? (
              <button onClick={start} className="w-full py-3 bg-red-600 rounded-xl text-black font-semibold">Start Live</button>
            ) : (
              <>
                <div className="text-sm text-gray-300 mb-3">Live — stream ID: <span className="font-mono text-xs text-white">{streamId}</span></div>
                <button onClick={stop} className="w-full py-3 bg-gray-700 rounded-xl text-white">End Stream</button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
