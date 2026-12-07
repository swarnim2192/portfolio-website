import { track } from "../analytics";
import { EMAIL, LINKEDIN, GITHUB, RESUME_URL } from "../links";

export default function About() {
  return (
    <div>
      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <h2 className="text-2xl font-bold">About</h2>
          <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-300">
            Hi, I'm Swarnim Khanal, a senior full stack software engineer with nearly five years of experience designing, building, testing, and supporting enterprise web applications across frontend, backend, APIs, and databases. For the last two and a half years I've been modernizing member, claims, and provider systems at Humana, and before that I built omnichannel order fulfillment and store inventory services at Best Buy. On the frontend I build responsive interfaces with React, Angular, and TypeScript; on the backend I build RESTful APIs and microservices with Java and Spring Boot, event-driven flows on Kafka, and relational databases with SQL and JPA/Hibernate. I ship through CI/CD on AWS, Azure, and Google Cloud with Docker and Kubernetes, secure applications with OAuth 2.0/OIDC, JWT, and RBAC, and work closely with product owners and designers in Agile teams.
          </p>
        </div>
        <aside className="self-start border border-slate-200 dark:border-white/10 rounded-2xl p-5 bg-white dark:bg-white/[0.04]">
          <h3 className="font-semibold">Quick Links</h3>
          <div className="mt-3 flex flex-col gap-2 text-slate-600 dark:text-slate-300">
            <a className="hover:text-sky-500 transition-colors" href={GITHUB} target="_blank" rel="noopener noreferrer">GitHub</a>
            <a className="hover:text-sky-500 transition-colors" href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a className="hover:text-sky-500 transition-colors break-all" href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <a className="hover:text-sky-500 transition-colors" href={RESUME_URL} download onClick={() => track("resume_download", { location: "about" })}>Download Resume (PDF)</a>
          </div>
          <h3 className="mt-5 font-semibold">Outside of work</h3>
          <div className="mt-2 flex flex-wrap gap-2">
            {["Music", "Sketching", "Football"].map(t => (
              <span key={t} className="text-xs px-2.5 py-1 rounded-full border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300">{t}</span>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
