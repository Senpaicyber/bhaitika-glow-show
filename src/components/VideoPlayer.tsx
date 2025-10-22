import { useRef, useEffect } from "react";
import { motion } from "framer-motion";

interface VideoPlayerProps {
  videoUrl: string;
  onEnded: () => void;
}

export const VideoPlayer = ({ videoUrl, onEnded }: VideoPlayerProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch((err) => {
        console.log("Autoplay prevented:", err);
      });
    }
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8 }}
      className="w-full max-w-4xl mx-auto"
    >
      <video
        ref={videoRef}
        src={videoUrl}
        onEnded={onEnded}
        controls
        muted
        className="w-full rounded-2xl shadow-2xl border-4 border-primary/30"
      />
    </motion.div>
  );
};
