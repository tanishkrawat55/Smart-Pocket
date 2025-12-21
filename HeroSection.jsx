import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center items-center text-center text-white overflow-hidden bg-gradient-to-br from-black via-gray-900 to-amber-900 px-6"
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      ></div>

      {/* Noise overlay (subtle grain effect) */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.08] pointer-events-none"></div>

      {/* Glow accents */}
      <div className="absolute -top-40 -left-40 w-[420px] h-[420px] bg-amber-500/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-[-140px] right-[-140px] w-[360px] h-[360px] bg-amber-400/15 rounded-full blur-3xl"></div>

      {/* Content */}
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="uppercase tracking-[0.35em] text-xs text-amber-300/80 mb-6 z-10"
      >
        Personal Finance Platform
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-5xl md:text-6xl font-extrabold leading-tight mb-6 z-10"
      >
        Take Control of Your{" "}
        <span className="text-amber-400 drop-shadow-[0_0_10px_#facc15]">
          Finances
        </span>
      </motion.h1>

      {/* Animated stat words */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.8 }}
        className="flex gap-4 text-sm md:text-base text-amber-300 font-semibold mb-8 z-10"
      >
        <span className="animate-pulse">Track</span>
        <span>•</span>
        <span className="animate-pulse delay-200">Budget</span>
        <span>•</span>
        <span className="animate-pulse delay-500">Improve</span>
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 1 }}
        className="max-w-2xl text-gray-300 text-lg leading-relaxed z-10"
      >
        Smart Pocket is a modern personal finance platform built to help you
        track expenses, manage budgets, and gain meaningful financial insights
        through a clean, intelligent, and user-focused experience.
      </motion.p>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-10 flex flex-col items-center text-gray-400 z-10"
      >
        <span className="text-xs mb-1 tracking-widest">SCROLL</span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.6 }}
          className="text-2xl"
        >
          ↓
        </motion.span>
      </motion.div>
    </section>
  );
}
