import Link from "next/link";

function getEmbed(url: string | null) {
  if (!url) return null;
  try {
    const u = new URL(url);
    if (u.host.includes("youtube.com") || u.host.includes("youtu.be")) {
      const id = u.searchParams.get("v") || u.pathname.split("/").pop();
      if (!id) return null;
      return `https://www.youtube.com/embed/${id}`;
    }
    if (u.host.includes("vimeo.com")) {
      const id = u.pathname.split("/").pop();
      if (!id) return null;
      return `https://player.vimeo.com/video/${id}`;
    }
    return url;
  } catch {
    return null;
  }
}

export default function VideoPage({ searchParams }: { searchParams: { src?: string } }) {
  const src = getEmbed(searchParams?.src ?? null);
  return (
    <div>
      <nav className="nav">
        <div className="brand">Video Walkthrough</div>
        <div className="navlinks">
          <Link href="/">Home</Link>
          <Link href="/slides">Slides</Link>
          <a href="/api/pptx">Download PPTX</a>
        </div>
      </nav>
      <div className="container">
        <h1>Educational Walkthrough</h1>
        <p className="note">
          Embed a compliant, high-level educational video that discusses methodology, lab setup,
          and remediation outcomes. Avoid step-by-step exploitation details or sensitive procedures.
        </p>
        {src ? (
          <div style={{position:'relative',paddingTop:'56.25%',borderRadius:12,overflow:'hidden',border:'1px solid #1f2a37',background:'#0f141c'}}>
            <iframe
              src={src}
              title="Educational Walkthrough"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              style={{position:'absolute',inset:0,width:'100%',height:'100%',border:'0'}}
            />
          </div>
        ) : (
          <div className="card">
            <h3>No video linked</h3>
            <p className="note">Pass a URL in the <code>?src=</code> query param to embed. Examples:</p>
            <ul>
              <li><code>/video?src=https://www.youtube.com/watch?v=dQw4w9WgXcQ</code></li>
              <li><code>/video?src=https://vimeo.com/123456</code></li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
