import { track } from "../analytics";
import { motion } from "framer-motion";
import { useState } from "react";

const projects = [
  {
    title: "T-Flash",
    desc: "Voice-first AI news pipeline converting real-time headlines into audio briefings using Gemini AI and ElevenLabs TTS. Features n8n automation, Supabase storage, and supports both web (Next.js) and mobile (Flutter) platforms.",
    stack: ["Next.js", "Flutter", "Gemini AI", "ElevenLabs", "n8n", "Supabase", "NewsAPI"],
    image: "/projects/tflash.jpeg",
    role: "Built the automated n8n pipeline (NewsAPI → summarize → synthesize → Supabase) behind a voice-first news companion with sub-second responses.",
    links: {
      code: "https://github.com/Rizsaurav/T-Flash"
    }
  },
  {
    title: "Booth Buddy",
    desc: "Web-based photo booth application for capturing and customizing digital photo strips with filters, stickers, and social sharing. Features user authentication, photo storage via Firebase, and modern web camera integration.",
    stack: ["React", "TypeScript", "Tailwind CSS", "Flask", "Firebase"],
    image: null, // add public/projects/boothbuddy.png and set it here to show a screenshot
    role: "Built the React interface with sub-second UI latency and integrated Firebase Auth and Storage for secure photo storage.",
    links: {
      code: "https://github.com/livlaurel/Booth-Buddy"
    }
  },
  {
    title: "NeuroTrade",
    desc: "Streamlit dashboard with yFinance live data and logistic regression (scikit-learn) for trend prediction; improved decision-making via clear UI/UX.",
    stack: ["Streamlit", "Pandas", "scikit-learn", "yFinance"],
    image: "/projects/stockanalysis.png",
    role: "Designed the real-time dashboard with live market data ingestion and model updates for risk insights.",
    links: {
      demo: "https://stock-analysis-kfvmhhdfye8zacg8gzwb2z.streamlit.app/",
      code: "https://github.com/swarnim2192/Stock-Analysis"
    }
  }
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12 }
  }
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] }
  }
};

export default function Projects() {
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e, index) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePosition({ x, y, index });
  };

  return (
    <div>
      <div>
        <h2 className="text-2xl font-bold">Projects</h2>
        <motion.div
          className="mt-8 grid gap-6 md:grid-cols-3"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
        >
          {projects.map((p, i) => (
            <motion.div
              key={i}
              variants={item}
              className="group relative flex flex-col overflow-hidden border border-slate-200 dark:border-white/10 rounded-xl bg-white dark:bg-white/[0.04] hover:border-sky-400/50 hover:shadow-xl transition-colors duration-300"
              onMouseMove={(e) => handleMouseMove(e, i)}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.3 }}
            >
              {/* Gradient overlay on hover */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{
                  background: `radial-gradient(600px circle at ${mousePosition.x}% ${mousePosition.y}%, rgba(56, 189, 248, 0.1), transparent 40%)`
                }}
              />

              <div className="relative z-10 flex flex-1 flex-col">
                {/* Project Image */}
                <div className="w-full aspect-video overflow-hidden rounded-t-xl bg-slate-100 dark:bg-slate-800">
                  {p.image ? (
                    <img
                      src={process.env.PUBLIC_URL + p.image}
                      alt={`${p.title} screenshot`}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-sky-600/40 via-slate-900 to-slate-950">
                      <span className="text-2xl font-bold text-white">{p.title}</span>
                      <span className="text-xs text-sky-200/80">{p.stack.slice(0, 3).join(" · ")}</span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-5 flex flex-1 flex-col">
                  <h3 className="text-xl font-semibold">{p.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{p.desc}</p>
                  {p.role && (
                    <p className="mt-3 text-sm text-slate-700 dark:text-slate-200">
                      <span className="font-semibold text-sky-600 dark:text-sky-400">My role: </span>{p.role}
                    </p>
                  )}

                  {/* Tech Stack */}
                  <div className="mt-4 mb-1 flex flex-wrap gap-2">
                    {p.stack.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs px-2 py-1 rounded-md border border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800/50"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Button Links */}
                  <div className="mt-auto pt-4 flex gap-3">
                    {p.links.demo && (
                      <a
                        href={p.links.demo}
                        onClick={() => track("click_project_demo", { project: p.title })}
                        className="px-4 py-2 rounded-lg bg-sky-400 text-slate-950 text-sm font-medium hover:bg-sky-300 hover:scale-105 transition-all duration-200 shadow-md hover:shadow-lg"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Demo
                      </a>
                    )}
                    {p.links.code && (
                      <a
                        href={p.links.code}
                        onClick={() => track("click_project_code", { project: p.title })}
                        className="px-4 py-2 rounded-lg border-2 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-sm font-medium hover:border-sky-400 dark:hover:border-sky-400 hover:text-sky-600 dark:hover:text-sky-400 hover:scale-105 transition-all duration-200"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Code
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
