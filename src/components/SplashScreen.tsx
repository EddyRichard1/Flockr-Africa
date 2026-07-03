import { motion, useReducedMotion } from "framer-motion";
import { TextEffect } from "@/components/ui/text-effect";
import { JourneyGraphic } from "@/components/ui/JourneyGraphic";
import { EASE_OUT } from "@/lib/motion";

export function SplashScreen({ headline, subtext }: { headline: string; subtext: string }) {
  const shouldReduceMotion = useReducedMotion();
  return (
    <div className="relative flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden bg-bg-base px-6">
      {/* Ambient trade-journey graphic */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-40">
        <div className="h-[70vh] w-full max-w-md">
          <JourneyGraphic />
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3, ease: EASE_OUT }}
        className="relative z-10 flex flex-col items-center text-center"
      >
        {/* Flockr wordmark (reserved box to avoid CLS) */}
        <div className="mb-8 flex h-16 items-center justify-center">
          <img
            src="/brand/flockr-white.png"
            alt="Flockr"
            width={180}
            height={64}
            className="h-16 w-auto"
            fetchPriority="high"
          />
        </div>

        <h1 className="font-display text-[28px] font-bold leading-[1.12] tracking-[-0.01em] text-fg">
          {shouldReduceMotion ? (
            headline
          ) : (
            <motion.span
              className="inline-block"
              animate={{
                opacity: [1, 0.3, 1],
                color: ["#ffffff", "#c1743a", "#ffffff"],
              }}
              transition={{
                duration: 1.4,
                ease: "easeInOut",
                repeat: Infinity,
                delay: 0.9,
              }}
            >
              <TextEffect per="word" as="span" preset="fade">
                {headline}
              </TextEffect>
            </motion.span>
          )}
        </h1>
        <div className="mt-3 text-[13px] font-medium leading-[1.55] uppercase tracking-[0.12em] text-fg-secondary">
          {shouldReduceMotion ? (
            subtext
          ) : (
            <motion.span
              className="inline-block"
              animate={{
                opacity: [1, 0.3, 1],
                color: ["#ffffff", "#c1743a", "#ffffff"],
              }}
              transition={{
                duration: 1.4,
                ease: "easeInOut",
                repeat: Infinity,
                delay: 1.3,
              }}
            >
              <TextEffect per="word" as="span" preset="fade" delay={0.4}>
                {subtext}
              </TextEffect>
            </motion.span>
          )}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-12 h-[2px] w-12 overflow-hidden rounded-full bg-fg/10"
        >
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: "0%" }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="h-full w-full bg-gold"
          />
        </motion.div>
      </motion.div>
    </div>
  );
}
