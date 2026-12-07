import Particles from "./Particles";

export default function About() {
  return (
    <div className="relative">
      <Particles count={20} opacity={0.15} />
      <div className="relative z-10 grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <h2 className="text-2xl font-bold">About</h2>
          <p className="mt-4 text-slate-600 dark:text-slate-300">
            Hi, I'm Swarnim Khanal, a senior full stack software engineer with nearly five years of experience designing, building, testing, and supporting enterprise web applications across frontend, backend, APIs, and databases. For the last two and a half years I've been modernizing member, claims, and provider systems at Humana, and before that I built omnichannel order fulfillment and store inventory services at Best Buy. On the frontend I build responsive interfaces with React, Angular, and TypeScript; on the backend I build RESTful APIs and microservices with Java and Spring Boot, event-driven flows on Kafka, and relational databases with SQL and JPA/Hibernate. I ship through CI/CD on AWS, Azure, and Google Cloud with Docker and Kubernetes, secure applications with OAuth 2.0/OIDC, JWT, and RBAC, and work closely with product owners and designers in Agile teams. When I'm not immersed in code, you'll find me listening to music, sketching, or playing football.
          </p>
        </div>
        <aside className="border border-slate-200 dark:border-slate-800 rounded-xl p-4 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm">
          <h3 className="font-semibold">Quick Links</h3>
          <div className="mt-3 flex flex-col gap-2">
            <a className="hover:text-sky-600 transition-colors" href="https://github.com/swarnim2192">GitHub</a>
            <a className="hover:text-sky-600 transition-colors" href="https://www.linkedin.com/in/swarnim-khanal/">LinkedIn</a>
            <a className="hover:text-sky-600 transition-colors" href="mailto:swarnimkhanal72@gmail.com">swarnimkhanal72@gmail.com</a>
          </div>
        </aside>
      </div>
    </div>
  );
}
