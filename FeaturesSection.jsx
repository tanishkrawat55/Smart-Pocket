import { motion } from "framer-motion";

export default function FeaturesSection() {
  const features = [
    {
      title: "Track Expenses",
      description:
        "Monitor your daily spending and visualize your transactions effortlessly.",
      icon: "💸",
      path: "/expenses",
    },
    {
      title: "Set Budgets",
      description:
        "Plan your monthly or weekly budgets and stay aware of your spending goals.",
      icon: "📊",
      path: "/budget",
    },
    {
      title: "Financial Insights",
      description:
        "Get AI-powered insights and suggestions to improve your financial habits.",
      icon: "🤖",
      path: "/insights",
    },
  ];

  return (
    <section
      id="features"
      className="min-h-screen bg-gradient-to-b from-black via-black-50 to-black-100 text-gray-900 flex flex-col items-center justify-center px-8 py-24"
    >
      <motion.h2
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-5xl font-extrabold text-amber-400 drop-shadow-[0_0_10px_#facc15] mb-16 text-center"
      >
        Powerful Features 🚀
      </motion.h2>

      <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-10 max-w-7xl w-full">
        {features.map((feature, index) => (
          <motion.a
            key={index}
            href={feature.path}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            whileHover={{
              scale: 1.03,
              backgroundColor: "#fef9c3",
            }}
            className="cursor-pointer bg-white border border-gray-200 rounded-2xl p-10 text-center h-[400px] flex flex-col justify-between shadow-sm hover:shadow-md transition-all duration-300"
          >
            <div className="text-6xl mb-6">{feature.icon}</div>
            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed text-base">
                {feature.description}
              </p>
            </div>

            <button className="mt-8 px-6 py-3 bg-amber-400 drop-shadow-[0_0_10px_#facc15] text-white font-semibold rounded-xl hover:bg-gray-700 transition-all duration-300">
              Explore →
            </button>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
