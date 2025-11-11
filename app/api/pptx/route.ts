import { NextRequest } from "next/server";
import PptxGenJS from "pptxgenjs";
import { slides } from "@/content/slides";

export async function GET(_req: NextRequest) {
  const pptx = new PptxGenJS();
  pptx.layout = "LAYOUT_16x9";

  // Title slide
  {
    const slide = pptx.addSlide();
    slide.addText("Penetration Testing (Educational)", {
      x: 0.5, y: 1.5, w: 12, h: 1.5, fontSize: 36, bold: true, align: "center",
    });
    slide.addText("High-level methodology, tools, remediation", {
      x: 1, y: 3, w: 11, h: 1, fontSize: 20, color: "6cb6ff", align: "center",
    });
  }

  // Content slides
  for (const s of slides) {
    const slide = pptx.addSlide();
    slide.addText(s.title, { x: 0.5, y: 0.6, w: 12, h: 1, fontSize: 28, bold: true });
    if (s.bullets?.length) {
      slide.addText(s.bullets.map((b) => `? ${b}`).join("\n"), {
        x: 0.9, y: 1.6, w: 11.5, h: 5, fontSize: 18, align: "left",
      });
    }
    if (s.note) {
      slide.addText(s.note, { x: 0.9, y: 6.7, w: 11.5, h: 0.8, fontSize: 12, color: "9fb0c3" });
    }
  }

  const ab = (await pptx.write({ outputType: "arraybuffer" })) as ArrayBuffer;
  const buf = Buffer.from(ab);
  return new Response(buf, {
    headers: {
      "Content-Type": "application/vnd.openxmlformats-officedocument.presentationml.presentation",
      "Content-Disposition": "attachment; filename=penetration-testing-educational.pptx",
      "Cache-Control": "no-store",
    },
  });
}
