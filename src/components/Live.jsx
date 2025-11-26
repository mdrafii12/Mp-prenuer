import { FiArrowLeft, FiVideoOff, FiVideo } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";

const Live = () => {
  const navigate = useNavigate();
  const videoRef = useRef(null);
  const [stream, setStream] = useState(null);
  const [cameraOn, setCameraOn] = useState(false);

  // 🎥 START CAMERA
  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: "user",
          width: { ideal: 720 },
          height: { ideal: 1280 }
        },
        audio: true,
      });

      setStream(mediaStream);

      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }

      setCameraOn(true);
    } catch (error) {
      console.error("Camera Error:", error);
      alert("Camera access denied or unavailable.");
    }
  };

  // 🎥 STOP CAMERA
  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
    }
    setCameraOn(false);
  };

  // 🧹 CLEANUP ON EXIT
  useEffect(() => {
    return () => {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, [stream]);

  return (
    <div className="w-full h-screen bg-black text-white flex flex-col relative">

      {/* HEADER */}
      <div className="flex items-center gap-3 p-4 border-b border-white/10 bg-black/80 backdrop-blur-md z-50">
        <button
          onClick={() => {
            stopCamera();
            navigate(-1);
          }}
          className="text-white/70 hover:text-white transition"
        >
          <FiArrowLeft size={22} />
        </button>
        <h1 className="text-lg font-semibold tracking-wide">Go Live</h1>
      </div>

      {/* CAMERA VIEW */}
      <div className="flex-1 flex items-center justify-center w-full px-4 pt-4 pb-28">
        <div className="w-full max-w-sm flex justify-center">
          {cameraOn ? (
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="w-full aspect-[9/16] bg-black border border-white/20 
                         rounded-2xl object-cover shadow-xl"
            />
          ) : (
            <div className="w-full aspect-[9/16] bg-black/40 border border-white/10 
                            rounded-2xl backdrop-blur-lg flex items-center justify-center 
                            text-white/60 text-sm tracking-wide text-center px-4">
              Camera is off — Tap Start Camera
            </div>
          )}
        </div>
      </div>

      {/* FIXED BOTTOM BUTTON */}
      <div className="fixed bottom-0 left-0 right-0 p-6 bg-black/90 backdrop-blur-xl border-t border-white/10 z-50">
        {!cameraOn ? (
          <button
            onClick={startCamera}
            className="w-full py-4 rounded-2xl flex items-center justify-center gap-3
                       bg-gradient-to-r from-red-600 to-red-500
                       text-white font-semibold text-xl tracking-wide
                       shadow-[0_0_20px_rgba(255,0,0,0.4)]
                       hover:shadow-[0_0_30px_rgba(255,0,0,0.6)]
                       hover:scale-[1.04] active:scale-[0.98]
                       transition-all duration-200"
          >
            <FiVideo size={18} /> Start Camera
          </button>
        ) : (
          <button
            onClick={stopCamera}
            className="w-full py-4 rounded-2xl flex items-center justify-center gap-3
                       bg-gray-700 text-white font-semibold text-xl tracking-wide
                       hover:bg-gray-600 hover:scale-[1.03] active:scale-[0.98]
                       transition-all duration-200"
          >
            <FiVideoOff size={18} /> Stop Camera
          </button>
        )}
      </div>
    </div>
  );
};

export default Live;
