import { motion } from "framer-motion";
import Particles from "./Particles";
import { useState } from "react";

const exp = [
  {
    title: "Humana",
    role: "Full Stack Java Developer",
    location: "Louisville, KY (Remote)",
    date: "May 2024 – Present",
    project: "Health Plan Technology Stacks & Legacy Modernization",
    summary: "Platform transformation program to replace aging claims, enrollment, and eligibility monoliths with cloud-native, FHIR-based microservices that exchange data with providers, clearinghouses, and member apps while meeting HIPAA and CMS interoperability rules.",
    points: [
      "Led the AngularJS to Angular 17 migration of the provider portal (45+ screens) and built a React 18 operations dashboard that tracks claim backlogs and prior authorization turnaround.",
      "Designed and built high-performance RESTful APIs (HL7 FHIR R4 with HAPI FHIR) for Patient, Coverage, Claim, and ExplanationOfBenefit resources on US Core and CARIN Blue Button profiles, serving the CMS Patient Access API at 1M+ requests per day.",
      "Owned the platform transformation of the legacy member eligibility and enrollment monolith into 6 Java 21 and Spring Boot 3.3 microservices, using the strangler fig pattern to move traffic one capability at a time with zero member-facing outages.",
      "Built integrations with third-party systems and heavy data transformations using Spring Batch and Kafka pipelines that convert X12 834, 837, and 835 files, HL7 v2 ADT messages, and C-CDA documents into canonical JSON and FHIR, and replaced overnight X12 270/271 and 278 batch files with real-time REST endpoints that respond in under 2 seconds.",
      "Secured APIs with authentication and authorization policies: OAuth 2.0/OIDC and SMART on FHIR scopes through Entra ID and the API Management gateway, RBAC, TLS 1.2+, Key Vault-managed encryption at rest, field-level masking, and FHIR AuditEvent logging in Splunk for HIPAA audits.",
      "Designed event-driven flows on Kafka and Azure Event Hubs for claim, enrollment, and authorization events, using idempotent consumers, dead letter topics, and replay to process 3M+ events per day with no data loss.",
      "Raised test coverage to 85% with JUnit 5, Mockito, Testcontainers, and Pact contract tests plus FHIR profile validation in CI, and mentored two junior developers through pairing and code reviews.",
      "Built the shared Spring Boot starters, Helm charts, and Terraform modules for the in-house enterprise platform, with security scanning (SonarQube, Snyk, Trivy) and OpenTelemetry tracing built into CI/CD pipelines; now used by 8 health plan teams, it cut new-service setup from two weeks to two days and production incident resolution time by 40%.",
      "Led the upgrade of 12 services from Java 11 and Spring Boot 2.7 to Java 21 and Spring Boot 3.3, handling the jakarta migration, Spring Security 6, and virtual threads, which cut eligibility-check p95 latency from 1.2 s to 350 ms.",
      "Built and deployed cloud-based member-correspondence and document-processing microservices on Google Cloud Platform using Cloud Run and Cloud Functions, backed by Cloud SQL (PostgreSQL) and Cloud Spanner, with Pub/Sub for asynchronous processing and Terraform-managed infrastructure.",
      "Built the Provider Access and Payer-to-Payer API services and prototyped a Da Vinci PAS, CRD, and DTR Prior Authorization API for Humana's CMS-0057-F program ahead of the January 2027 deadline; also wrote the Python and SQL pipeline behind the required public prior authorization metrics report.",
      "Used AI-assisted software engineering tools (GitHub Copilot, Claude Code, and Cursor) daily for legacy code analysis, test generation, and refactoring, and co-wrote and documented the team guidelines for reviewing AI-generated code and keeping PHI out of prompts.",
      "Shipped an LLM feature with Azure OpenAI and Spring AI that summarizes prior authorization attachments for nurse reviewers, with a Python FastAPI guardrail service redacting PHI before inference, reducing average review time by 25% while a nurse makes every decision."
    ]
  },
  {
    title: "Best Buy",
    role: "Full Stack Java Developer",
    location: "Minneapolis, MN (Remote)",
    date: "Feb 2022 – Apr 2024",
    project: "Omnichannel Order Fulfillment & Store Inventory Platform",
    summary: "Microservices platform behind buy-online-pick-up-in-store and ship-from-store orders, covering real-time inventory availability, order routing, and fulfillment analytics.",
    points: [
      "Built and owned Spring Boot 2.7 and Java 17 microservices and REST services for order routing, store inventory lookup, and pickup notifications behind buy-online-pick-up-in-store across nearly 1,000 stores.",
      "Developed Angular 14/15 single-page applications with TypeScript, RxJS, Angular Material, and PrimeNG for store associates and fulfillment teams, replacing legacy jQuery screens with a shared component library.",
      "Parallelized multi-store inventory checks with CompletableFuture and ExecutorService, reducing response time from 1.2 s to 400 ms, and added a Node.js backend-for-frontend to cut client round trips.",
      "Designed the database layer with PostgreSQL, PL/SQL, and JPA/Hibernate, using Couchbase (NoSQL) as a low-latency cache for store availability.",
      "Deployed services with Docker on Amazon EKS (AWS), managed infrastructure as code with Terraform through pull requests, and maintained Jenkins and Maven CI/CD pipelines with SonarQube quality gates.",
      "Built Kafka producers and consumers with Spring Kafka, using offset-based reprocessing and dead letter topics so failed order events could be replayed safely.",
      "Replaced legacy Hystrix with OpenFeign and Resilience4j circuit breakers, retries, and bulkheads, cutting timeout-related order failures by 35% during holiday peak.",
      "Practiced TDD and pair programming in Agile Scrum, writing test cases and automating regression tests with Selenium 4 while raising JUnit 5 and Mockito coverage to 80%.",
      "Supported production by monitoring services with Dynatrace and moving the team's services to patched Log4j2 2.17+ with SLF4J after the Log4Shell disclosure.",
      "Wrote Python (PySpark) ETL for scheduled AWS Glue jobs that load fulfillment data into Redshift, removing 10+ hours of manual reporting work a week; S3 lifecycle rules with Glacier archival lowered storage costs by 20%."
    ]
  }
];

const list = { hidden:{opacity:0}, show:{opacity:1, transition:{staggerChildren:0.08}} };
const item = { hidden:{opacity:0, y:10}, show:{opacity:1, y:0, transition:{duration:0.35}} };

export default function Experience() {
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e, index) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePosition({ x, y, index });
  };

  return (
    <div className="relative">
      <Particles count={20} opacity={0.15} />
      <div className="relative z-10">
        <h2 className="text-2xl font-bold">Experience</h2>
        <motion.div className="mt-6 space-y-6" variants={list} initial="hidden" whileInView="show" viewport={{ once:true, amount:0.25 }}>
          {exp.map((e, index) => (
            <motion.article 
              key={e.title} 
              className="group relative rounded-2xl border border-white/20 dark:border-white/10 p-6 backdrop-blur-xl bg-white/10 dark:bg-white/5 overflow-hidden cursor-pointer" 
              variants={item}
              whileHover={{ y: -8, scale: 1.01 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              onMouseMove={(ev) => handleMouseMove(ev, index)}
              style={{
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
              }}
            >
              {/* Hover glow effect */}
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{
                  background: mousePosition.index === index 
                    ? `radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, rgba(255, 255, 255, 0.15) 0%, transparent 50%)`
                    : 'none'
                }}
              />
              
              {/* Animated border glow */}
              <div className="absolute inset-[-2px] rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-400 animate-border-rotate pointer-events-none" 
                style={{
                  background: 'linear-gradient(45deg, transparent, rgba(59, 130, 246, 0.6), transparent, rgba(168, 85, 247, 0.6), transparent)',
                  backgroundSize: '200% 200%',
                  padding: '2px',
                  WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                  WebkitMaskComposite: 'xor',
                  maskComposite: 'exclude',
                }}
              />

              <div className="relative z-10">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-3">
                  <div>
                    <h3 className="text-lg font-semibold bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">{e.title}</h3>
                    <p className="italic text-slate-600 dark:text-slate-300">{e.role}</p>
                  </div>
                  <div className="text-sm text-slate-500 dark:text-slate-400 whitespace-nowrap">{e.location} • {e.date}</div>
                </div>
                {e.project && (
                  <p className="font-medium text-sky-500 dark:text-sky-400">Project: {e.project}</p>
                )}
                {e.summary && (
                  <p className="mt-1 mb-3 text-sm italic text-slate-500 dark:text-slate-400">{e.summary}</p>
                )}
                <ul className="list-disc pl-5 space-y-1 text-slate-600 dark:text-slate-300">
                  {e.points.map(p => (<li key={p}>{p}</li>))}
                </ul>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>

      <style jsx>{`
        @keyframes border-rotate {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-border-rotate {
          animation: border-rotate 3s linear infinite;
        }
      `}</style>
    </div>
  );
}
