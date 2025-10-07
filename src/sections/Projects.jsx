import { useState } from "react";
import { motion } from "motion/react";

const Projects = () => {
  const [flippedId, setFlippedId] = useState(null);

  const myProjects = [
    {
      id: 1,
      title: "Restaurant Website",
      description:
        "A premium restaurant website with smooth animations, menu exploration, and modern UI design.",
      img: "/assets/projects/TastyBiteswebsite.png",
      tech: ["React", "TailwindCSS", "Framer Motion"],
      link: "https://your-restaurant-demo-link.com",
    },
    {
      id: 2,
      title: "Calculator",
      description:
        "A responsive calculator app with clean UI and instant calculations.",
      img: "/assets/calculator.jpg",
      tech: ["HTML", "CSS", "JavaScript"],
      link: "https://your-calculator-demo-link.com",
    },
    {
      id: 3,
      title: "Color Picker",
      description:
        "Pick and copy color codes instantly using an interactive modern UI.",
      img: "/assets/color-picker.jpg",
      tech: ["React", "CSS", "JavaScript"],
      link: "https://your-color-picker-demo-link.com",
    },
    {
      id: 4,
      title: "To-Do List",
      description:
        "Manage daily tasks efficiently with add, delete, and edit features.",
      img: "/assets/todo-list.jpg",
      tech: ["HTML", "CSS", "JavaScript"],
      link: "https://your-todo-demo-link.com",
    },
    {
      id: 5,
      title: "Stopwatch",
      description:
        "A simple and elegant stopwatch with start, stop, and reset options.",
      img: "/assets/stopwatch.jpg",
      tech: ["React", "CSS", "JavaScript"],
      link: "https://your-stopwatch-demo-link.com",
    },
  ];

  return (
    <section className="py-20 text-center text-white c-space section-spacing">
      <h2 className="text-4xl font-bold mb-12">🚀 My Projects</h2>

      <div className="flex flex-wrap justify-center gap-10">
        {myProjects.map((project) => {
          const isFlipped = flippedId === project.id;
          return (
            <div
              key={project.id}
              className="relative w-80 h-96 [perspective:1200px] cursor-pointer"
              onClick={() =>
                setFlippedId(isFlipped ? null : project.id)
              }
            >
              <motion.div
                className="relative w-full h-full transition-transform duration-700 [transform-style:preserve-3d]"
                animate={{ rotateY: isFlipped ? 180 : 0 }}
              >
                {/* FRONT SIDE */}
                <div className="absolute inset-0 rounded-2xl overflow-hidden bg-gradient-to-br from-white/10 to-white/5 border border-white/20 shadow-2xl [backface-visibility:hidden]">
                  <img
                    src={project.img}
                    alt={project.title}
                    className="h-2/3 w-full object-cover"
                  />
                  <div className="p-4 flex flex-col justify-center items-center">
                    <h3 className="text-lg font-semibold">{project.title}</h3>
                    <p className="text-sm text-gray-300 mt-2">
                      Tap to see details ↻
                    </p>
                  </div>
                </div>

                {/* BACK SIDE */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-500/30 to-purple-600/30 backdrop-blur-lg border border-white/20 text-white p-5 text-center [transform:rotateY(180deg)] [backface-visibility:hidden] flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-bold mb-3">{project.title}</h3>
                    <p className="text-sm text-gray-200 mb-4">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap justify-center gap-2">
                      {project.tech.map((item, i) => (
                        <span
                          key={i}
                          className="px-2 py-1 text-xs bg-white/20 rounded-lg border border-white/30"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-block bg-white/20 hover:bg-white/30 text-sm px-3 py-2 rounded-lg border border-white/40 transition-all"
                  >
                    🔗 View Project
                  </a>
                </div>
              </motion.div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Projects;
