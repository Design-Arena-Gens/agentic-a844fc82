import Link from "next/link";
import SlideDeck from "@/components/SlideDeck";
import { slides } from "@/content/slides";

export default function SlidesPage() {
  return (
    <div>
      <nav className="nav">
        <div className="brand">Slides</div>
        <div className="navlinks">
          <Link href="/">Home</Link>
          <Link href="/tools">Tools & Services</Link>
          <a href="/api/pptx">Download PPTX</a>
        </div>
      </nav>
      <SlideDeck slides={slides} />
    </div>
  );
}
