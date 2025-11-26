import { motion, AnimatePresence } from "framer-motion";
import { FiVideo, FiX } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

const CreateModal = ({ isOpen, onClose }) => {
  const navigate = useNavigate();

  const handleStartLive = () => {
    onClose();
    navigate("/live");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* BACKDROP */}
          <motion.div
            className="fixed inset-0 bg-black/60 backdrop-blur-md z-40"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* MODAL */}
          <motion.div
            className="fixed bottom-0 left-0 right-0 z-50"
            initial={{ y: 200 }}
            animate={{ y: 0 }}
            exit={{ y: 200 }}
            transition={{ type: "spring", stiffness: 120 }}
          >
            <div className="relative mx-auto max-w-md bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 shadow-[0_8px_40px_rgba(0,0,0,0.4)]">
              
              {/* CLOSE BUTTON */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 text-white/70 hover:text-white transition"
              >
                <FiX size={22} />
              </button>

              {/* TITLE */}
              <h2 className="text-xl font-semibold text-white mb-6 text-center tracking-wide">
                Go Live
              </h2>

              {/* LIVE BUTTON */}
              <button
                onClick={handleStartLive}
                className="flex items-center justify-center gap-3 w-full py-4 rounded-xl font-medium bg-red-600/90 hover:bg-red-700 text-white transition transform hover:scale-[1.03] shadow-lg text-lg"
              >
                <FiVideo size={24} />
                Start Live Session
              </button>

              {/* FOOTNOTE */}
              <p className="text-center text-[11px] text-white/50 mt-5 tracking-wide">
                Broadcast. Connect. Inspire.
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CreateModal;
