export const tools = [
  {
    name: "Burp Collaborator",
    summary:
      "Detects out-of-band interactions to help identify certain classes of vulnerabilities. Use only in scoped lab environments with authorization.",
  },
  {
    name: "Vega Scanner",
    summary:
      "Automated web scanner providing high-level insights. Treat findings as hypotheses requiring safe validation.",
  },
  {
    name: "Censys",
    summary:
      "Public internet-wide scan data to help enumerate externally visible assets. Use to inform external attack surface management.",
  },
  {
    name: "EyeWitness",
    summary:
      "Captures web previews/screenshots to assist triage and review, reducing manual effort in cataloging services.",
  },
  {
    name: "Impacket (scripts)",
    summary:
      "Python collection for interacting with network protocols in a lab. Use responsibly and within explicit authorization.",
  },
];

export const services = [
  {
    name: "Web Server (HTTP)",
    summary:
      "Application and middleware exposure at layer 7. Focus on secure headers, TLS, and dependency hygiene.",
  },
  {
    name: "SSH",
    summary:
      "Administrative remote access. Emphasize key-based auth, MFA, restrict access, and audit.",
  },
  {
    name: "SMB",
    summary:
      "Network file sharing. Enforce strict ACLs, disable legacy dialects, and monitor usage.",
  },
  {
    name: "FTP",
    summary:
      "Legacy file transfer. Prefer secure alternatives (SFTP/FTPS), restrict exposure, and audit logins.",
  },
  {
    name: "Database (PostgreSQL)",
    summary:
      "Data layer. Apply least privilege, network isolation, strong auth, and regular patching.",
  },
];
