import { motion } from "framer-motion";
import { track } from "../analytics";
import { RESUME_URL } from "../links";

const stats = [
  { value: "~5 yrs", label: "Building enterprise web apps" },
  { value: "1M+", label: "API requests per day served" },
  { value: "3M+", label: "Events per day processed" },
  { value: "8 teams", label: "On the platform I built" },
];

const wrap = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.08 } } };
const item = { hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } } };

export default function Hero() {
  return (
    <div className="relative overflow-hidden bg-slate-950">
      {/* Calm background: one blue glow over a faint dot grid */}
      <div aria-hidden="true" className="absolute inset-0">
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage: "radial-gradient(rgba(148,163,184,0.35) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
            maskImage: "radial-gradient(ellipse 80% 70% at 50% 40%, black 30%, transparent 100%)",
            WebkitMaskImage: "radial-gradient(ellipse 80% 70% at 50% 40%, black 30%, transparent 100%)",
          }}
        />
        <div
          className="absolute -top-40 left-1/2 -translate-x-1/2 w-[70rem] h-[40rem] rounded-full"
          style={{ background: "radial-gradient(closest-side, rgba(14,165,233,0.28), transparent)" }}
        />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 pt-40 pb-16 sm:pt-44 sm:pb-20">
        <motion.div className="grid md:grid-cols-[1.4fr_1fr] gap-12 items-center" variants={wrap} initial={false} animate="show">
          {/* Text */}
          <div className="text-center md:text-left order-2 md:order-1">
            <motion.div variants={item}
              className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-sm text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Open to senior full stack roles · Remote / US
            </motion.div>

            <motion.h1 variants={item} className="mt-5 text-4xl sm:text-6xl font-extrabold tracking-tight text-white">
              Swarnim Khanal
            </motion.h1>
            <motion.p variants={item} className="mt-3 text-xl sm:text-2xl font-medium text-sky-300">
              Senior Full Stack Software Engineer
            </motion.p>
            <motion.p variants={item} className="mt-4 max-w-xl mx-auto md:mx-0 text-slate-300 leading-relaxed">
              I build cloud-native Java and Spring Boot microservices and modern React and Angular front ends for
              enterprise platforms, most recently modernizing health plan systems at Humana.
            </motion.p>

            <motion.div variants={item} className="mt-8 flex flex-wrap items-center justify-center md:justify-start gap-3">
              <a href={RESUME_URL} download onClick={() => track("resume_download", { location: "hero" })}
                className="px-5 py-2.5 rounded-xl bg-sky-400 text-slate-950 font-medium hover:bg-sky-300 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300">
                Download Resume
              </a>
              <a href="#experience"
                className="px-5 py-2.5 rounded-xl border border-slate-600 text-white hover:border-sky-400 hover:bg-white/5 transition-colors">
                View Experience
              </a>
              <a href="#contact"
                className="px-5 py-2.5 rounded-xl text-slate-300 hover:text-white transition-colors">
                Contact Me →
              </a>
            </motion.div>
          </div>

          {/* Photo */}
          <motion.div variants={item} className="order-1 md:order-2 flex justify-center md:justify-end">
            <div className="relative">
              <div aria-hidden="true" className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-sky-500/40 to-transparent blur-xl" />
              <img
                src={process.env.PUBLIC_URL + "/headshot.webp"}
                fetchPriority="high"
                alt="Swarnim Khanal"
                width="320"
                height="320"
                className="relative w-52 h-52 sm:w-72 sm:h-72 rounded-[2rem] object-cover ring-1 ring-white/15 shadow-2xl"
                loading="eager"
                decoding="async"
              />
            </div>
          </motion.div>
        </motion.div>

        {/* Impact numbers */}
        <motion.dl
          className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10"
          variants={wrap} initial={false} animate="show"
        >
          {stats.map(s => (
            <motion.div key={s.label} variants={item} className="bg-slate-950/90 px-5 py-5 text-center md:text-left">
              <dt className="sr-only">{s.label}</dt>
              <dd className="text-2xl sm:text-3xl font-bold text-white">{s.value}</dd>
              <dd className="mt-1 text-sm text-slate-400">{s.label}</dd>
            </motion.div>
          ))}
        </motion.dl>
      </div>
    </div>
  );
}
