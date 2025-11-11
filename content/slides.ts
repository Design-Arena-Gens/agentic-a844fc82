export type Slide = {
  title: string;
  bullets?: string[];
  note?: string;
};

export const slides: Slide[] = [
  {
    title: "Penetration Testing (Educational Overview)",
    bullets: [
      "Purpose: validate defenses and reduce risk",
      "Conduct only with explicit written authorization",
      "Follow legal/ethical guidelines and scope",
      "Focus on remediation and measurable outcomes"
    ]
  },
  {
    title: "7 Steps: 1) Reconnaissance",
    bullets: [
      "Passive intel: open-source info, asset inventory, fingerprinting",
      "High-level goal: map external attack surface without interaction",
      "Artifacts: asset list, tech stack hypotheses, risk hypotheses"
    ],
    note: "Educational summary only; avoids procedural instruction"
  },
  {
    title: "7 Steps: 2) Scanning",
    bullets: [
      "High-level enumeration of reachable services and versions",
      "Map authentication surfaces and exposure (no exploitation)",
      "Artifacts: service catalog, exposure matrix"
    ]
  },
  {
    title: "7 Steps: 3) Gaining Access (Ethical)",
    bullets: [
      "Attempt to validate weaknesses within authorized scope",
      "Prioritize low-risk validations that minimize impact",
      "Artifacts: proof-of-concept results and risk ratings"
    ]
  },
  {
    title: "7 Steps: 4) Maintaining Access (Controlled)",
    bullets: [
      "Demonstrate potential persistence ethically and reversibly",
      "Limit duration; revert environment to known-good state",
      "Artifacts: persistence vectors and containment guidance"
    ]
  },
  {
    title: "7 Steps: 5) Clearing Tracks (Forensic Hygiene)",
    bullets: [
      "Document actions and ensure safe cleanup within scope",
      "Preserve audit data per engagement rules",
      "Artifacts: audit trail and cleanup confirmation"
    ]
  },
  {
    title: "7 Steps: 6) Reporting",
    bullets: [
      "Executive summary: business impact and priorities",
      "Technical details: validated findings and evidence",
      "Actionable remediation with owner and timeline"
    ]
  },
  {
    title: "7 Steps: 7) Remediation",
    bullets: [
      "Mitigate, patch, and harden prioritized risks",
      "Validate fixes; add monitoring and guardrails",
      "Lessons learned: improve processes and baseline"
    ]
  },
  {
    title: "Selected Tools (High-Level)",
    bullets: [
      "Burp Collaborator: out-of-band interaction detection",
      "Vega: automated web scan insights (educational use)",
      "Censys: external asset discovery (public sources)",
      "EyeWitness: capture web service previews for review",
      "Impacket (scripts): protocol interaction (lab only)"
    ],
    note: "Use responsibly, in lab scope with authorization"
  },
  {
    title: "Target Services (Lab Examples)",
    bullets: [
      "Web Server (HTTP): application layer exposure",
      "SSH: administrative access surface",
      "SMB: file sharing and enumeration risk",
      "FTP: legacy file transfer considerations",
      "Database (PostgreSQL): data access controls"
    ]
  },
  {
    title: "Ubuntu 22.04 (Victim) / Kali (Attacker) Lab",
    bullets: [
      "Isolated, non-production lab environment only",
      "Minimal datasets; no real PII or secrets",
      "Clear scope, rollback plan, and monitoring"
    ]
  },
  {
    title: "Reconnaissance: Techniques (Examples)",
    bullets: [
      "Public sources: registries, certificates, DNS records",
      "Technology fingerprints: headers and banners",
      "Risk hypotheses: misconfigurations and exposure areas"
    ]
  },
  {
    title: "Scanning: Techniques (Examples)",
    bullets: [
      "Service discovery: identify ports and protocols",
      "Version hypotheses: plan patch validation",
      "Review authentication, encryption, and defaults"
    ]
  },
  {
    title: "Gaining Access: Techniques (Examples)",
    bullets: [
      "Safe validation of misconfigurations",
      "Input handling assessment and access control checks",
      "Avoid disruptive tests; capture evidence safely"
    ]
  },
  {
    title: "Maintaining Access: Techniques (Examples)",
    bullets: [
      "Document theoretical persistence vectors",
      "Time-box and revert all changes",
      "Use change logs and approvals"
    ]
  },
  {
    title: "Clearing Tracks: Techniques (Examples)",
    bullets: [
      "Follow change-control cleanup steps",
      "Preserve required logs for forensics",
      "Validate environment integrity post-test"
    ]
  },
  {
    title: "Reporting: Techniques (Examples)",
    bullets: [
      "Evidence-backed findings and risk ratings",
      "Clear reproduction notes for internal validation",
      "Remediation owners and timelines"
    ]
  },
  {
    title: "Remediation: Techniques (Examples)",
    bullets: [
      "Harden configs, patch versions, rotate secrets",
      "Principle of least privilege and network segmentation",
      "Continuous monitoring and guardrails"
    ]
  },
  {
    title: "Securing the 5 Services (High-Level)",
    bullets: [
      "HTTP: TLS, secure headers, dependency hygiene",
      "SSH: key-based auth, MFA, restricted shells",
      "SMB: strict ACLs, disable legacy protocols",
      "FTP: prefer SFTP/FTPS, restrict access, audit",
      "DB: minimum privileges, network isolation, strong auth"
    ]
  },
  {
    title: "Ethics & Compliance",
    bullets: [
      "Written authorization and defined scope",
      "Respect privacy and minimize impact",
      "Report promptly; focus on defense improvements"
    ]
  }
];
