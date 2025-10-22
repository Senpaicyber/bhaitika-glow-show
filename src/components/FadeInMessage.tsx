import { motion } from "framer-motion";

interface FadeInMessageProps {
  message: string;
}

export const FadeInMessage = ({ message }: FadeInMessageProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.5, ease: "easeOut" }}
      className="text-center"
    >
      <h2 className="text-4xl md:text-6xl font-playfair font-bold text-foreground glow-text px-4">
        {message}
      </h2>
    </motion.div>
  );
};
