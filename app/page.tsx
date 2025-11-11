import Link from "next/link";

export default function HomePage() {
  return (
    <div>
      <nav className="nav">
        <div className="brand">Penetration Testing (Educational)</div>
        <div className="navlinks">
          <Link href="/slides">Slides</Link>
          <Link href="/tools">Tools & Services</Link>
          <Link href="/video">Video Walkthrough</Link>
          <a href="/api/pptx">Download PPTX</a>
        </div>
      </nav>

      <div className="container">
        <h1>Penetration Testing Overview</h1>
        <p className="note">
          This site presents a high-level, ethical overview of penetration testing for
          defensive education and risk management. It avoids step-by-step instructions
          or exploit guidance.
        </p>

        <div className="card-grid">
          <div className="card">
            <h3>View Slides</h3>
            <p>Keyboard-friendly slide deck covering the full methodology.</p>
            <p><Link className="button" href="/slides">Open Slides</Link></p>
          </div>
          <div className="card">
            <h3>Download PPTX</h3>
            <p>Export the slides as a PowerPoint file.</p>
            <p><a className="button" href="/api/pptx">Get PPTX</a></p>
          </div>
          <div className="card">
            <h3>Tools & Services</h3>
            <p>High-level descriptions of tools and target services.</p>
            <p><Link className="button" href="/tools">Explore</Link></p>
          </div>
          <div className="card">
            <h3>Video Walkthrough</h3>
            <p>Embed a compliant, educational walkthrough video.</p>
            <p><Link className="button" href="/video">Open Video Page</Link></p>
          </div>
        </div>
      </div>
    </div>
  );
}
