import { motion } from "framer-motion";

export default function ImageModal({ url, close }) {
  if (!url) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50"
      onClick={close}
    >
      <motion.img
        src={url}
        onClick={(e) => e.stopPropagation()}
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.6, opacity: 0 }}
        transition={{ type: "spring", stiffness: 150 }}
        className="max-w-2xl max-h-[80vh] rounded-lg shadow-xl"
      />
    </div>
  );
}
