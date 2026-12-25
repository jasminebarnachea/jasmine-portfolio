"use client";

import type { StaticImageData } from "next/image";
import { MemoFolder, type MemoSheet } from "./ui/memo-folder";
import { certifications } from "../data/portfolio";
import ccnaEnterprise from "../assets/certficates/CCNA.jpg";
import ccnaSwitch from "../assets/certficates/CCNA:Switch.jpg";
import ccnav7 from "../assets/certficates/CCNAv7.jpg";
import intro from "../assets/certficates/Intro.jpg";
import oracle from "../assets/certficates/oracle.jpg";
import smartbridge from "../assets/certficates/smartbridge.jpg";

const certificateImages: Record<string, StaticImageData> = {
  "ccna-enterprise": ccnaEnterprise,
  "ccna-switch": ccnaSwitch,
  ccnav7,
  intro,
  oracle,
  smartbridge,
};

function CertSheet({ index, title, image }: { index: number; title: string; image: StaticImageData }) {
  return (
    <div className="flex h-full flex-col bg-white p-3">
      <div className="relative min-h-0 flex-1 overflow-hidden rounded-[8px] border border-neutral-200 bg-neutral-100">
        <img src={image.src} alt={title} draggable={false} className="absolute inset-0 h-full w-full object-contain" />
      </div>
      <div className="mt-2 flex items-center justify-between gap-2">
        <span className="shrink-0 text-[10px] font-semibold tracking-wide text-neutral-400">0{index + 1}</span>
        <span className="line-clamp-2 text-right text-[11px] font-medium leading-tight text-neutral-800">{title}</span>
      </div>
      <a
        href={image.src}
        target="_blank"
        rel="noreferrer"
        className="mt-1.5 text-[10px] font-medium uppercase tracking-[0.08em] text-neutral-400 underline decoration-neutral-300 underline-offset-2 hover:text-black"
      >
        View full size ↗
      </a>
    </div>
  );
}

export default function CertFolder() {
  const sheets: MemoSheet[] = certifications.map((cert, index) => ({
    id: cert.image,
    label: `Certificate ${index + 1}: ${cert.title}`,
    paper: "#ffffff",
    content: <CertSheet index={index} title={cert.title} image={certificateImages[cert.image]} />,
  }));

  return (
    <MemoFolder
      title="Certifications"
      subtitle={`${certifications.length} certificates`}
      sheets={sheets}
      glow={["#f4f4f4", "#8f8f8f"]}
    />
  );
}
