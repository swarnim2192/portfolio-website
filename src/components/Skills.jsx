import { motion } from "framer-motion";
import { useState } from "react";
import { track } from "../analytics";

const core = ["Java", "Spring Boot", "React", "Angular", "TypeScript", "Microservices", "Apache Kafka", "PostgreSQL", "AWS", "Azure", "Docker", "Kubernetes"];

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
      <motion.div className="mt-3 flex flex-wrap gap-2.5" variants={container} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}>
        {core.map(skill => (
          <motion.span key={skill} variants={item}
            className="px-4 py-2 rounded-xl border border-sky-400/40 bg-sky-50 dark:bg-sky-500/10 text-slate-900 dark:text-white font-medium">
            {skill}
          </motion.span>
        ))}
      </motion.div>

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
