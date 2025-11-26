import React, { useEffect, useRef } from "react";
import { doc, getDoc, onSnapshot, collection, addDoc, updateDoc } from "firebase/firestore";
import { db } from "../firebase";
import { useParams, useNavigate } from "react-router-dom";

const configuration = {
  iceServers: [
    { urls: "stun:stun.l.google.com:19302" },
    // add TURN in production for reliability
  ],
};

export default function WatchLive() {
  const { id: streamId } = useParams(); // route: /watch-live/:id
  const remoteVideoRef = useRef(null);
  const pcRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!streamId) return;

    const pc = new RTCPeerConnection(configuration);
    pcRef.current = pc;

    // play remote stream
    pc.ontrack = (event) => {
      if (remoteVideoRef.current) {
        // If multiple tracks, combine into a MediaStream
        remoteVideoRef.current.srcObject = event.streams[0];
      }
    };

    // collect viewer ICE candidates and push to Firestore
    pc.onicecandidate = async (event) => {
      if (event.candidate) {
        try {
          const streamDocRef = doc(db, "streams", streamId);
          await addDoc(collection(streamDocRef, "viewerCandidates"), event.candidate.toJSON());
        } catch (err) {
          console.warn("Failed to push viewer candidate", err);
        }
      }
    };

    // fetch stream doc (offer)
    const streamDocRef = doc(db, "streams", streamId);

    (async () => {
      const snap = await getDoc(streamDocRef);
      if (!snap.exists()) {
        alert("Stream not found or ended.");
        navigate(-1);
        return;
      }
      const data = snap.data();
      if (!data.offer) {
        alert("No offer found for this stream.");
        navigate(-1);
        return;
      }

      // set remote description (host offer)
      const offer = data.offer;
      await pc.setRemoteDescription(new RTCSessionDescription(offer));

      // create answer
      const answer = await pc.createAnswer();
      await pc.setLocalDescription(answer);

      // write answer to Firestore
      await updateDoc(streamDocRef, {
        answer: {
          type: answer.type,
          sdp: answer.sdp,
        },
      });

      // listen for host ICE candidates and add them
      const hostCandidatesRef = collection(streamDocRef, "hostCandidates");
      const unsubscribeHost = onSnapshot(hostCandidatesRef, (snap) => {
        snap.docChanges().forEach((change) => {
          if (change.type === "added") {
            const cand = change.doc.data();
            pc.addIceCandidate(new RTCIceCandidate(cand)).catch(console.error);
          }
        });
      });

      // listen for viewers? not needed here for single viewer case
      // no loading state used

      // cleanup on unmount
      return () => {
        unsubscribeHost();
        pc.close();
      };
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [streamId]);

  if (!streamId) {
    return <div className="min-h-screen flex items-center justify-center text-gray-400">No stream selected</div>;
  }

  return (
    <div className="w-full h-screen bg-black text-white flex flex-col">
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <div className="bg-white/5 rounded-2xl p-4">
            <video ref={remoteVideoRef} autoPlay playsInline className="w-full aspect-[9/16] rounded-xl object-cover bg-black" />
            <div className="mt-4 text-center">
              <button onClick={() => navigate(-1)} className="px-4 py-2 rounded-md bg-white text-black">Back</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
