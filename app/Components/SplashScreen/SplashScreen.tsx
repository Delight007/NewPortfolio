import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";

const SplashScreen = ({ onComplete }) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 2200);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {isVisible && (
        <div key="splash" className="splash-screen">
          {/* Top half - slides up */}
          <motion.div
            className="splash-half splash-top"
            initial={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          />

          {/* Bottom half - slides down */}
          <motion.div
            className="splash-half splash-bottom"
            initial={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          />

          {/* Logo centered on top of both halves */}
          <motion.div
            className="splash-logo-wrapper"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{
              opacity: 0,
              scale: 0.8,
              transition: { duration: 0.35 },
            }}
            transition={{
              duration: 0.8,
              ease: [0.16, 1, 0.3, 1] as const,
              delay: 0.2,
            }}
          >
            <Image
              src="/Isolated%20black%20metallic%20LG%20monogram.png"
              alt="Levi Lafiya Gana logo"
              width={1280}
              height={1280}
              className="splash-logo relative z-10 rounded-2xl bg-white p-3"
            />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default SplashScreen;
