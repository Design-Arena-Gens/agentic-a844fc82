import Link from "next/link";
import { tools, services } from "@/content/toolsServices";

export default function ToolsPage() {
  return (
    <div>
      <nav className="nav">
        <div className="brand">Tools & Services</div>
        <div className="navlinks">
          <Link href="/">Home</Link>
          <Link href="/slides">Slides</Link>
          <a href="/api/pptx">Download PPTX</a>
        </div>
      </nav>

      <div className="container">
        <h1>Tools</h1>
        <p className="note">High-level descriptions only; no step-by-step usage or exploit guidance.</p>
        <div className="card-grid">
          {tools.map((t) => (
            <div className="list-tile" key={t.name}>
              <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',gap:8}}>
                <strong>{t.name}</strong>
                <span className="badge">Educational</span>
              </div>
              <div className="note" style={{marginTop:8}}>{t.summary}</div>
            </div>
          ))}
        </div>

        <div className="hr" />

        <h1>Target Services (Lab)</h1>
        <p className="note">Commonly assessed services in isolated lab environments.</p>
        <div className="card-grid">
          {services.map((s) => (
            <div className="list-tile" key={s.name}>
              <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',gap:8}}>
                <strong>{s.name}</strong>
                <span className="badge">Harden</span>
              </div>
              <div className="note" style={{marginTop:8}}>{s.summary}</div>
            </div>
          ))}
        </div>

        <div className="hr" />

        <h2>Ethical Use</h2>
        <p className="note">
          Only test with written authorization and within defined scope. This site avoids procedural
          or exploit content and focuses on defense and remediation.
        </p>
      </div>
    </div>
  );
}
