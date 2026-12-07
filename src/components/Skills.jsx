import { motion } from "framer-motion";
import { useState } from "react";
import { track } from "../analytics";

const core = [
  ["Java", "java"], ["Spring Boot", "spring"], ["React", "react"], ["Angular", "angular"],
  ["TypeScript", "typescript"], ["Microservices", null], ["Apache Kafka", "apachekafka"], ["PostgreSQL", "postgresql"],
  ["AWS", "aws"], ["Azure", "azure"], ["Docker", "docker"], ["Kubernetes", "kubernetes"],
];

function MicroservicesIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="#0ea5e9" strokeWidth="1.8" aria-hidden="true">
      <rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="8.5" y="14" width="7" height="7" rx="1.5" /><path d="M6.5 10v2h11v-2M12 12v2" />
    </svg>
  );
}

const skills = {
  "Languages": ["Java (21/17/11)", "Python (3.12)", "JavaScript", "TypeScript", "SQL", "PL/SQL"],
  "Frontend": ["React 18", "Angular (14–17)", "AngularJS (migration)", "HTML5", "CSS3", "RxJS", "Angular Material", "PrimeNG", "Bootstrap", "Tailwind CSS", "Framer Motion", "Responsive UI"],
  "Backend, APIs & Microservices": ["Spring Boot 3.x/2.7", "Spring MVC", "Spring Security 6", "Spring Data JPA", "Spring Batch", "Spring Cloud (OpenFeign, Resilience4j)", "Hibernate", "RESTful APIs", "OpenAPI 3 (Swagger)", "Microservices", "Event-Driven Architecture", "API Gateway (Azure API Management)", "OAuth 2.0/OIDC", "JWT", "RBAC", "FastAPI", "Node.js", "Third-Party API Integration"],
  "Databases & Messaging": ["PostgreSQL", "Oracle (PL/SQL)", "Azure SQL", "Cloud SQL", "Cloud Spanner", "Amazon Redshift", "Couchbase (NoSQL cache)", "Apache Kafka", "Azure Event Hubs", "Google Pub/Sub"],
  "Testing": ["JUnit 5", "Mockito", "Testcontainers", "Pact", "pytest", "Jest", "Jasmine/Karma", "Selenium 4", "Postman", "TDD"],
  "Cloud, Containers & CI/CD": ["Microsoft Azure (AKS, Functions, API Management, Event Hubs, Service Bus, Key Vault, Entra ID)", "Google Cloud (Cloud Run, Cloud Functions, Cloud SQL, Spanner, Pub/Sub, GKE)", "AWS (EKS, S3, Glacier, IAM, VPC, CloudWatch, Glue, Redshift)", "Docker", "Kubernetes", "Helm", "Terraform", "GitHub Actions", "Jenkins", "Azure DevOps Pipelines", "Maven", "Gradle", "Git", "Linux", "JIRA", "Confluence"],
  "Observability & Security": ["OpenTelemetry", "Dynatrace", "Splunk", "CloudWatch", "Azure Monitor", "Log4j2/SLF4J", "SonarQube", "Snyk", "Trivy", "TLS 1.2+", "Encryption at Rest", "Audit Logging"],
  "AI-Assisted Development & LLM": ["Azure OpenAI", "Spring AI", "Prompt Engineering", "LLM Guardrails (PHI Redaction)", "GitHub Copilot", "Claude Code", "Cursor"],
  "Healthcare Interoperability & Compliance": ["HL7 FHIR R4", "HAPI FHIR", "US Core", "CARIN Blue Button", "Da Vinci (PAS, CRD, DTR)", "SMART on FHIR", "HL7 v2", "C-CDA", "EDI X12 (834, 837, 835, 270/271, 278)", "CMS-0057-F", "HIPAA", "PHI Protection"]
};

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.05 } } };
const item = { hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } } };

const chip = "text-sm px-3 py-1 rounded-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900/60 text-slate-700 dark:text-slate-300";

export default function Skills() {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <h2 className="text-2xl font-bold">Skills</h2>

      <h3 className="mt-6 text-lg font-semibold text-sky-600 dark:text-sky-400">Core stack</h3>
      <motion.ul className="mt-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3" variants={container} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
        {core.map(([name, icon]) => (
          <motion.li key={name} variants={item}
            className="flex items-center gap-3 px-3 py-3 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] hover:border-sky-400/50 transition-colors">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white p-1.5">
              {icon
                ? <img src={`${process.env.PUBLIC_URL}/icons/${icon}.svg`} alt="" width="24" height="24" className="w-6 h-6 object-contain" loading="lazy" />
                : <MicroservicesIcon />}
            </span>
            <span className="text-sm font-medium text-slate-900 dark:text-white">{name}</span>
          </motion.li>
        ))}
      </motion.ul>

      <button
        type="button"
        onClick={() => { setOpen(!open); if (!open) track("skills_expand"); }}
        aria-expanded={open}
        className="mt-6 text-sm font-medium text-sky-600 dark:text-sky-400 hover:underline focus-visible:outline-2 focus-visible:outline-sky-400"
      >
        {open ? "Hide full skill set" : "Also worked with: show full skill set"}
      </button>

      {open && (
        <div className="mt-5 grid gap-6 md:grid-cols-2">
          {Object.entries(skills).map(([category, list]) => (
            <div key={category}>
              <h4 className="font-semibold text-slate-800 dark:text-slate-200 mb-2">{category}</h4>
              <div className="flex flex-wrap gap-2">
                {list.map(skill => <span key={skill} className={chip}>{skill}</span>)}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
