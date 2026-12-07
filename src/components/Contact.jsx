import { track } from "../analytics";
import { EMAIL, LINKEDIN, GITHUB, RESUME_URL } from "../links";

const btn = "inline-flex items-center justify-center px-5 py-2.5 rounded-xl text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-sky-400";

export default function Contact() {
  return (
    <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.04] p-8 sm:p-10 text-center">
      <h2 className="text-2xl sm:text-3xl font-bold">Let's work together</h2>
      <p className="mt-3 max-w-2xl mx-auto text-slate-600 dark:text-slate-300">
        I'm open to senior full stack and backend engineering roles. The fastest way to reach me is email, and I usually reply within a day.
      </p>
      <a
        href={`mailto:${EMAIL}`}
        onClick={() => track("contact_click", { method: "email" })}
        className="mt-6 inline-block text-lg font-semibold text-sky-600 dark:text-sky-400 hover:underline"
      >
        {EMAIL}
      </a>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <a href={`mailto:${EMAIL}`} onClick={() => track("contact_click", { method: "email_button" })}
          className={`${btn} bg-sky-400 text-slate-950 hover:bg-sky-300`}>Email me</a>
        <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" onClick={() => track("contact_click", { method: "linkedin" })}
          className={`${btn} border border-slate-300 dark:border-slate-600 hover:border-sky-400`}>LinkedIn</a>
        <a href={GITHUB} target="_blank" rel="noopener noreferrer" onClick={() => track("contact_click", { method: "github" })}
          className={`${btn} border border-slate-300 dark:border-slate-600 hover:border-sky-400`}>GitHub</a>
        <a href={RESUME_URL} download onClick={() => track("resume_download", { location: "contact" })}
          className={`${btn} border border-slate-300 dark:border-slate-600 hover:border-sky-400`}>Download Resume</a>
      </div>
    </div>
  );
}
