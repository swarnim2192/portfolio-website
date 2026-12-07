import { motion } from "framer-motion";
import Particles from "./Particles";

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

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.07 } } };
const item = { hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } } };

export default function Skills() {
  return (
    <div className="relative">
      <Particles count={25} opacity={0.15} />
      <div className="relative z-10">
        <h2 className="text-2xl font-bold">Skills</h2>
        <motion.div
          className="mt-6 space-y-8"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
        >
          {Object.entries(skills).map(([category, list]) => (
            <motion.div key={category} variants={item}>
              <h3 className="text-lg font-semibold text-sky-500 mb-3">{category}</h3>
              <div className="flex flex-wrap gap-2">
                {list.map(skill => (
                  <motion.span
                    key={skill}
                    className="text-sm px-3 py-1 rounded-full border border-slate-300 dark:border-slate-700 bg-white/40 dark:bg-slate-950/40 hover:bg-sky-100 dark:hover:bg-sky-900/50 backdrop-blur-sm transition"
                    whileHover={{ scale: 1.05 }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
