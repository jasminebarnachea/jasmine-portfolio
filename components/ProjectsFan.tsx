"use client";

import type { StaticImageData } from "next/image";
import { CardFan, type FanItem } from "./ui/card-fan";
import { projects } from "../data/portfolio";
import recipeOne from "../assets/picture/recipe1.jpg";
import recipeTwo from "../assets/picture/recipe2.jpg";
import capstoneOne from "../assets/picture/capstone1.jpg";
import capstoneTwo from "../assets/picture/casptone2.jpg";
import careerBridgeOne from "../assets/picture/cb.png";
import careerBridgeTwo from "../assets/picture/cb1.png";
import careerBridgeThree from "../assets/picture/cb2.png";
import triFareOverview from "../assets/picture/trifare-agoo-overview.png";
import lguOne from "../assets/picture/lgu.png";
import lguTwo from "../assets/picture/lgu2.png";
import lguThree from "../assets/picture/lgu3.png";
import aiOne from "../assets/picture/ai.jpg";
import aiTwo from "../assets/picture/ai2.jpg";
import aiThree from "../assets/picture/ai3.jpg";

const projectImages: Record<string, StaticImageData[]> = {
  "Recipe Finder": [recipeOne, recipeTwo],
  "PetSit Connect": [capstoneOne, capstoneTwo],
  "CareerBridge AI": [careerBridgeOne, careerBridgeTwo, careerBridgeThree],
  "TriFare Agoo": [triFareOverview],
  "LGU-DigiVault": [lguOne, lguTwo, lguThree],
  AiDeaMo: [aiOne, aiTwo, aiThree],
};

// Order shown in the fan: 01 Recipe Finder … 06 AiDeaMo.
const fanOrder = [
  "Recipe Finder",
  "PetSit Connect",
  "CareerBridge AI",
  "TriFare Agoo",
  "LGU-DigiVault",
  "AiDeaMo",
];

function Face({
  images,
  languages,
  website,
  video,
}: {
  images: StaticImageData[];
  languages: string[];
  website?: string;
  video?: string;
}) {
  return (
    <div className="flex h-full w-full flex-col bg-[#f3f2ef] p-3">
      <div className="flex min-h-0 flex-1 items-center justify-center gap-1.5 overflow-hidden">
        {images.map((image) => (
          <img
            key={image.src}
            src={image.src}
            alt=""
            draggable={false}
            className="h-full max-h-full rounded-md border border-black/10 object-contain"
          />
        ))}
      </div>
      <div className="mt-2 flex items-center justify-between gap-2">
        <span className="truncate text-[9px] font-medium uppercase tracking-[0.08em] text-neutral-500">
          {languages.join(" · ")}
        </span>
        <span className="flex shrink-0 items-center gap-2 text-[11px] font-medium text-neutral-700">
          {video && (
            <a
              href={video}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="underline decoration-neutral-300 underline-offset-2 hover:text-black"
            >
              demo
            </a>
          )}
          {website && (
            <a
              href={website}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              aria-label="Open project website"
              className="hover:text-black"
            >
              ↗
            </a>
          )}
        </span>
      </div>
    </div>
  );
}

export default function ProjectsFan() {
  const byTitle = new Map(projects.map((p) => [p.title, p]));
  const items: FanItem[] = fanOrder.map((title) => {
    const project = byTitle.get(title)!;
    return {
      id: title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      note: title,
      label: title,
      content: (
        <Face
          images={projectImages[title]}
          languages={project.languages}
          website={project.website}
          video={project.video}
        />
      ),
    };
  });

  return (
    <section id="projects" className="section projects-fan-section">
      <div className="section-head">
        <span className="section-title">01 — Projects</span>
      </div>
      <CardFan items={items} watermark={false} />
    </section>
  );
}
