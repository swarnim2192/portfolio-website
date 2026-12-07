import { track } from "../analytics";
import { EMAIL, LINKEDIN, GITHUB } from "../links";
export default function Footer() {
  return (
    <footer className="mt-24">
      <div className="max-w-6xl mx-auto px-4 py-6 text-sm text-slate-500 dark:text-slate-400 flex flex-col sm:flex-row items-center justify-between gap-2 border-t border-slate-200 dark:border-slate-800">
        <span>
          © {new Date().getFullYear()} Swarnim Khanal · Built with React &amp; Tailwind CSS ·{" "}
          <a href="https://github.com/swarnim2192/portfolio-website" target="_blank" rel="noopener noreferrer"
            onClick={() => track("social_click", { network: "source" })} className="underline-offset-2 hover:underline hover:text-sky-400">View source</a>
        </span>
        <div className="flex gap-4">
          <a href={GITHUB} onClick={() => track("social_click",{network:"github"})} className="hover:text-sky-600">GitHub</a>
          <a href={LINKEDIN} onClick={() => track("social_click",{network:"linkedin"})} className="hover:text-sky-600">LinkedIn</a>
          <a href={`mailto:${EMAIL}`} onClick={() => track("social_click",{network:"email"})} className="hover:text-sky-600">Email</a>
        </div>
      </div>
    </footer>
  );
}
