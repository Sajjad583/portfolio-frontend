import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import "@/styles/resume.css";
import ResumeSheet from "@/components/resume/ResumeSheet";
import { getFreshResumeData } from "@/lib/resume-data";

export const metadata: Metadata = {
  title: "Résumé (print) — Sajjad Ahmad",
  robots: { index: false, follow: false },
};

async function FreshSheet() {
  await connection();
  return (
    <div className="cvprint">
      <ResumeSheet data={await getFreshResumeData()} />
    </div>
  );
}

/**
 * The résumé sheet with uncached content. The PDF route (app/Sajjad_Ahmad_Resume.pdf) opens this page in headless
 * Chrome and prints only the `.cvprint` element.
 */
export default function ResumePrintPage() {
  return (
    <Suspense fallback={null}>
      <FreshSheet />
    </Suspense>
  );
}
