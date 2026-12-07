import { motion } from "framer-motion";
import { useState } from "react";
import { track } from "../analytics";

// Text wrapped in **double asterisks** is rendered bold (used for metrics).
// The first `highlights` points are always shown; the rest sit behind "Show more".
const exp = [
  {
    title: "Humana",
    initials: "H",
    role: "Full Stack Java Developer",
    location: "Louisville, KY (Remote)",
    date: "May 2024 – Present",
    project: "Health Plan Technology Stacks & Legacy Modernization",
    summary: "Platform transformation program to replace aging claims, enrollment, and eligibility monoliths with cloud-native, FHIR-based microservices that exchange data with providers, clearinghouses, and member apps while meeting HIPAA and CMS interoperability rules.",
    highlights: 5,
    points: [
      "Owned the platform transformation of the legacy member eligibility and enrollment monolith into **6 Java 21 and Spring Boot 3.3 microservices**, using the strangler fig pattern to move traffic one capability at a time with **zero member-facing outages**.",
      "Designed and built high-performance RESTful APIs (HL7 FHIR R4 with HAPI FHIR) for Patient, Coverage, Claim, and ExplanationOfBenefit resources on US Core and CARIN Blue Button profiles, serving the CMS Patient Access API at **1M+ requests per day**.",
      "Built the shared Spring Boot starters, Helm charts, and Terraform modules for the in-house enterprise platform, with security scanning (SonarQube, Snyk, Trivy) and OpenTelemetry tracing built into CI/CD pipelines; now used by **8 health plan teams**, it cut new-service setup from **two weeks to two days** and production incident resolution time by **40%**.",
      "Led the upgrade of **12 services** from Java 11 and Spring Boot 2.7 to Java 21 and Spring Boot 3.3, handling the jakarta migration, Spring Security 6, and virtual threads, which cut eligibility-check p95 latency from **1.2 s to 350 ms**.",
      "Designed event-driven flows on Kafka and Azure Event Hubs for claim, enrollment, and authorization events, using idempotent consumers, dead letter topics, and replay to process **3M+ events per day** with no data loss.",
      "Led the AngularJS to Angular 17 migration of the provider portal (**45+ screens**) and built a React 18 operations dashboard that tracks claim backlogs and prior authorization turnaround.",
      "Built integrations with third-party systems and heavy data transformations using Spring Batch and Kafka pipelines that convert X12 834, 837, and 835 files, HL7 v2 ADT messages, and C-CDA documents into canonical JSON and FHIR, and replaced overnight X12 270/271 and 278 batch files with real-time REST endpoints that respond in **under 2 seconds**.",
      "Secured APIs with authentication and authorization policies: OAuth 2.0/OIDC and SMART on FHIR scopes through Entra ID and the API Management gateway, RBAC, TLS 1.2+, Key Vault-managed encryption at rest, field-level masking, and FHIR AuditEvent logging in Splunk for HIPAA audits.",
      "Raised test coverage to **85%** with JUnit 5, Mockito, Testcontainers, and Pact contract tests plus FHIR profile validation in CI, and mentored two junior developers through pairing and code reviews.",
      "Built and deployed cloud-based member-correspondence and document-processing microservices on Google Cloud Platform using Cloud Run and Cloud Functions, backed by Cloud SQL (PostgreSQL) and Cloud Spanner, with Pub/Sub for asynchronous processing and Terraform-managed infrastructure.",
      "Built the Provider Access and Payer-to-Payer API services and prototyped a Da Vinci PAS, CRD, and DTR Prior Authorization API for Humana's CMS-0057-F program ahead of the January 2027 deadline; also wrote the Python and SQL pipeline behind the required public prior authorization metrics report.",
      "Shipped an LLM feature with Azure OpenAI and Spring AI that summarizes prior authorization attachments for nurse reviewers, with a Python FastAPI guardrail service redacting PHI before inference, reducing average review time by **25%** while a nurse makes every decision.",
      "Used AI-assisted software engineering tools (GitHub Copilot, Claude Code, and Cursor) daily for legacy code analysis, test generation, and refactoring, and co-wrote and documented the team guidelines for reviewing AI-generated code and keeping PHI out of prompts."
    ]
  },
  {
    title: "Best Buy",
    initials: "BB",
    role: "Full Stack Java Developer",
    location: "Minneapolis, MN (Remote)",
    date: "Feb 2022 – Apr 2024",
    project: "Omnichannel Order Fulfillment & Store Inventory Platform",
    summary: "Microservices platform behind buy-online-pick-up-in-store and ship-from-store orders, covering real-time inventory availability, order routing, and fulfillment analytics.",
    highlights: 5,
    points: [
      "Built and owned Spring Boot 2.7 and Java 17 microservices and REST services for order routing, store inventory lookup, and pickup notifications behind buy-online-pick-up-in-store across **nearly 1,000 stores**.",
      "Parallelized multi-store inventory checks with CompletableFuture and ExecutorService, reducing response time from **1.2 s to 400 ms**, and added a Node.js backend-for-frontend to cut client round trips.",
      "Replaced legacy Hystrix with OpenFeign and Resilience4j circuit breakers, retries, and bulkheads, cutting timeout-related order failures by **35%** during holiday peak.",
      "Wrote Python (PySpark) ETL for scheduled AWS Glue jobs that load fulfillment data into Redshift, removing **10+ hours** of manual reporting work a week; S3 lifecycle rules with Glacier archival lowered storage costs by **20%**.",
      "Developed Angular 14/15 single-page applications with TypeScript, RxJS, Angular Material, and PrimeNG for store associates and fulfillment teams, replacing legacy jQuery screens with a shared component library.",
      "Designed the database layer with PostgreSQL, PL/SQL, and JPA/Hibernate, using Couchbase (NoSQL) as a low-latency cache for store availability.",
      "Deployed services with Docker on Amazon EKS (AWS), managed infrastructure as code with Terraform through pull requests, and maintained Jenkins and Maven CI/CD pipelines with SonarQube quality gates.",
      "Built Kafka producers and consumers with Spring Kafka, using offset-based reprocessing and dead letter topics so failed order events could be replayed safely.",
      "Practiced TDD and pair programming in Agile Scrum, writing test cases and automating regression tests with Selenium 4 while raising JUnit 5 and Mockito coverage to **80%**.",
      "Supported production by monitoring services with Dynatrace and moving the team's services to patched Log4j2 2.17+ with SLF4J after the Log4Shell disclosure."
    ]
  }
];

function Rich({ text }) {
  return text.split("**").map((part, i) =>
    i % 2 === 1
      ? <strong key={i} className="font-semibold text-slate-900 dark:text-sky-200">{part}</strong>
      : <span key={i}>{part}</span>
  );
}

const list = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.08 } } };
const item = { hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0, transition: { duration: 0.35 } } };

function Job({ e, last }) {
  const [open, setOpen] = useState(false);
  const visible = open ? e.points : e.points.slice(0, e.highlights);
  const hidden = e.points.length - e.highlights;

  return (
    <motion.li variants={item} className="relative pl-14 sm:pl-20">
      {/* Timeline line and marker */}
      {!last && <span aria-hidden="true" className="absolute left-[1.15rem] sm:left-[1.65rem] top-12 bottom-[-2rem] w-px bg-gradient-to-b from-sky-500/60 to-slate-700/40" />}
      <span aria-hidden="true"
        className="absolute left-0 top-1 flex h-10 w-10 sm:h-14 sm:w-14 items-center justify-center rounded-xl border border-sky-400/40 bg-slate-900 text-sm sm:text-base font-bold text-sky-300">
        {e.initials}
      </span>

      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
        <div>
          <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{e.title}</h3>
          <p className="text-slate-600 dark:text-slate-300">{e.role}</p>
        </div>
        <div className="text-sm text-slate-500 dark:text-slate-400 sm:whitespace-nowrap sm:text-right">
          <div className="font-medium text-slate-300">{e.date}</div>
          <div>{e.location}</div>
        </div>
      </div>

      <div className="mt-4 -ml-14 sm:ml-0 rounded-2xl border border-slate-200 dark:border-white/10 p-5 sm:p-6 bg-white dark:bg-white/[0.03]">
        {e.project && (
          <p className="font-medium text-sky-600 dark:text-sky-400">Project: {e.project}</p>
        )}
        {e.summary && (
          <p className="mt-1 mb-3 text-sm italic text-slate-500 dark:text-slate-400">{e.summary}</p>
        )}
        <ul className="list-disc pl-5 space-y-1.5 text-slate-600 dark:text-slate-300 marker:text-sky-500">
          {visible.map(p => (<li key={p}><Rich text={p} /></li>))}
        </ul>
        {hidden > 0 && (
          <button
            type="button"
            onClick={() => { setOpen(!open); if (!open) track("experience_expand", { company: e.title }); }}
            aria-expanded={open}
            className="mt-4 text-sm font-medium text-sky-600 dark:text-sky-400 hover:underline focus-visible:outline-2 focus-visible:outline-sky-400"
          >
            {open ? "Show less" : `Show ${hidden} more`}
          </button>
        )}
      </div>
    </motion.li>
  );
}

export default function Experience() {
  return (
    <div>
      <h2 className="text-2xl font-bold">Experience</h2>
      <motion.ol className="mt-8 space-y-12" variants={list} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.05 }}>
        {exp.map((e, i) => <Job key={e.title} e={e} last={i === exp.length - 1} />)}
      </motion.ol>
    </div>
  );
}
