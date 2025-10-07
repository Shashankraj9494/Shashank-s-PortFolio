"use client";
import { motion } from "framer-motion";

const highlights = [
  {
    title: "Full Stack Development",
    description: "React, Node.js, MongoDB, building modern web apps.",
    icon: "💻",
  },
  {
    title: "Computer Vision",
    description: "Real-time object detection and tracking projects.",
    icon: "🤖",
  },
  {
    title: "DevOps & CI/CD",
    description: "Git, Docker, automated deployment pipelines.",
    icon: "⚙️",
  },
  {
    title: "Problem Solving",
    description: "Strong DSA and competitive programming skills.",
    icon: "🧩",
  },
];

const Card = ({ icon, title, description }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6 }}
      className="sticky top-12 w-full h-[80vh] mx-auto my-8 rounded-3xl bg-gradient-to-tr from-indigo-600 to-purple-500 shadow-2xl p-10 flex flex-col justify-center items-center text-center text-white"
    >
      <div className="text-6xl mb-6">{icon}</div>
      <h3 className="text-4xl font-bold mb-4">{title}</h3>
      <p className="text-lg md:text-xl text-white/80">{description}</p>
    </motion.div>
  );
};

export default function Highlights() {
  return (
    <section className="c-space relative">
      {/* Fixed section title */}
      <h2 className="text-heading text-center mb-12 top-0 z-50 bg-black/80 py-4">
        My Skills & Achievements
      </h2>

      <div className="flex flex-col w-full">
        {highlights.map((item, index) => (
          <Card key={index} {...item} />
        ))}

        {/* Extra space so last card scrolls fully */}
        <div className="h-32"></div>
      </div>
    </section>
  );
}
