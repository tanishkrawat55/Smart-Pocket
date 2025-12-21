import { motion } from "framer-motion";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="min-h-[70vh] bg-black text-white flex flex-col items-center justify-center px-6 py-20"
    >
      {/* Heading */}
      <motion.h2
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-5xl font-extrabold bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 text-transparent bg-clip-text drop-shadow-[0_0_15px_#facc15] mb-10 text-center tracking-wide"
      >
        About Smart Pocket 💰
      </motion.h2>

      {/* Content Box */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="max-w-5xl bg-gradient-to-b from-gray-900 to-black p-10 rounded-3xl shadow-[0_0_25px_#facc15] border border-amber-400/20 text-center"
      >
        <p className="text-lg leading-relaxed text-gray-300 mb-6">
          <span className="text-amber-400 font-semibold">Smart Pocket</span> is
          your intelligent finance companion — designed to simplify how you
          manage your money. From tracking expenses and setting budgets to
          offering clear insights, it empowers you to make smarter financial
          decisions with confidence.
        </p>

        <p className="text-lg leading-relaxed text-gray-300">
          We combine minimal design, real-time data, and intuitive features to
          give you complete control over your spending. Your journey to better
          money management begins with a single pocket — <span className="text-amber-400 font-medium">Smart Pocket</span>.
        </p>
      </motion.div>

      {/* Footer Tagline */}
      <motion.p
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="mt-10 text-base text-gray-400 italic"
      >
        “Your money. Your goals. Your Smart Pocket.”
      </motion.p>
    </section>
  );
}
