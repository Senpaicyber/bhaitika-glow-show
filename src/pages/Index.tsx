import { useState } from "react";
import { motion } from "framer-motion";
import { FireworksBackground } from "@/components/FireworksBackground";
import { ImageCarousel } from "@/components/ImageCarousel";
import { VideoPlayer } from "@/components/VideoPlayer";
import { FadeInMessage } from "@/components/FadeInMessage";
import { MusicToggle } from "@/components/MusicToggle";

const Index = () => {
  const [stage, setStage] = useState<"carousel" | "video" | "message">("carousel");

  // Placeholder images - Users can easily replace these
  const images = [
    "https://images.unsplash.com/photo-1511895426328-dc8714191300?w=800&h=600&fit=crop",
    "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&h=600&fit=crop",
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop",
  ];

  // Placeholder video URL - Users can replace with their own
  const videoUrl = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4";

  // Optional background music URL - Users can add their own
  const audioUrl = undefined; // Add your audio URL here

  return (
    <div className="relative min-h-screen overflow-hidden">
      <FireworksBackground />
      
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 py-12">
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-5xl md:text-7xl lg:text-8xl font-playfair font-black text-center mb-8 glow-text float-animation"
        >
          Happy Bhaitika ✨
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="w-full max-w-5xl"
        >
          {stage === "carousel" && (
            <ImageCarousel
              images={images}
              onComplete={() => setStage("video")}
            />
          )}

          {stage === "video" && (
            <VideoPlayer
              videoUrl={videoUrl}
              onEnded={() => setStage("message")}
            />
          )}

          {stage === "message" && (
            <FadeInMessage message="Soon to be in the good old days…" />
          )}
        </motion.div>

        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center"
        >
          <p className="text-muted-foreground text-sm md:text-base font-inter">
            Made with ❤️ for Bhai & Tika memories
          </p>
        </motion.footer>
      </div>

      <MusicToggle audioUrl={audioUrl} />
    </div>
  );
};

export default Index;
