import { connection } from "next/server";
import { getSetting } from "@/lib/content";
import { renderResumePdf } from "@/lib/resume-pdf";

export const maxDuration = 60;

/**
 * The downloadable résumé, printed on every request from the current content so admin edits show up at once.
 * The URL matches the `resumePdf` site setting.
 */
export async function GET() {
  await connection(); // never prerender
  try {
    const [pdf, resume] = await Promise.all([renderResumePdf(), getSetting("resume")]);
    const name = resume.file.name.replace(/[^\w.-]+/g, "_").replace(/\.pdf$/i, "") || "Resume";
    return new Response(pdf, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `inline; filename="${name}.pdf"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("Résumé PDF failed:", error);
    return new Response("The résumé PDF could not be generated right now. Please try again in a moment.", {
      status: 503,
      headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store", "Retry-After": "30" },
    });
  }
}
