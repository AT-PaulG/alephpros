import type { ReactNode } from "react";
import type { BuildDrawingName } from "@/data/home";

/**
 * Elevation drawings for the home carousel, used until a slide has a real project photo.
 * Same style as SystemDrawing: one thin stroke, a ground line, dimension ticks, no fills.
 */
const drawings: Record<BuildDrawingName, ReactNode> = {
  // Two-story house: main gable, side wing, garage, dimension line underneath.
  house: (
    <>
      <path d="M10 300h580" />
      <path d="M150 300V150M330 300V150M130 162 240 66l110 96" />
      <path d="M150 210h180" />
      <rect x="176" y="164" width="36" height="34" />
      <rect x="268" y="164" width="36" height="34" />
      <path d="M194 164v34M286 164v34M176 181h36M268 181h36" />
      <rect x="222" y="232" width="36" height="68" />
      <rect x="170" y="236" width="34" height="38" />
      <rect x="276" y="236" width="34" height="38" />
      <circle cx="240" cy="116" r="12" />
      <path d="M330 206h170v94M318 206l34-46h126l36 46z" />
      <rect x="364" y="232" width="112" height="68" />
      <path d="M364 249h112M364 266h112M364 283h112" />
      <path d="M150 220H76v80M64 220l22-28h64M96 240h34v34H96z" />
      <path d="M76 326h424M76 319v14M150 319v14M330 319v14M500 319v14" />
      <path d="M540 66v234M533 66h14M533 210h14M533 300h14" />
    </>
  ),
  // Shop or café interior: ceiling grid, pendants over a counter, tiled wall, glass partition.
  commercial: (
    <>
      <path d="M10 300h580M40 40h520M40 40v260M560 40v260" />
      <path d="M40 62h520M105 40v22M170 40v22M235 40v22M300 40v22M365 40v22M430 40v22M495 40v22" />
      <path d="M110 62v44M180 62v44M250 62v44" />
      <path d="M96 118a14 12 0 0 1 28 0zM166 118a14 12 0 0 1 28 0zM236 118a14 12 0 0 1 28 0z" />
      <path d="M64 140h232v72H64zM64 158h232M64 176h232M64 194h232" />
      <path d="M93 140v18M151 140v18M209 140v18M267 140v18M122 158v18M180 158v18M238 158v18M93 176v18M151 176v18M209 176v18M267 176v18M122 194v18M180 194v18M238 194v18" />
      <path d="M56 226h248v10H56zM64 236v64M296 236v64M122 236v64M180 236v64M238 236v64" />
      <path d="M336 84h200v216M336 84v216M402 84v216M470 84v216M336 116h200M412 204v24" />
      <path d="M40 326h520M40 319v14M336 319v14M560 319v14" />
    </>
  ),
  // Kitchen elevation: pendants, hood, cabinets and island.
  remodel: (
    <>
      <path d="M10 300h580M40 40h520M40 40v260M560 40v260" />
      <path d="M200 40v52M300 40v52M400 40v52" />
      <path d="M186 92h28l-6 16h-16zM286 92h28l-6 16h-16zM386 92h28l-6 16h-16z" />
      <path d="M60 60h100v80H60zM110 60v80M440 60h100v80H440zM490 60v80" />
      <path d="M40 190h520M60 190v110M110 190v110M160 190v110M440 190v110M490 190v110M540 190v110" />
      <path d="M160 214h280v86M160 204h280v10M160 204v10" />
      <path d="M230 214v86M300 214v86M370 214v86" />
      <path d="M40 326h520M40 319v14M160 319v14M440 319v14M560 319v14" />
    </>
  ),
};

export function BuildDrawing({
  name,
  className = "",
}: {
  name: BuildDrawingName;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 600 344"
      preserveAspectRatio="xMidYMid meet"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      aria-hidden="true"
      className={className}
    >
      {drawings[name]}
    </svg>
  );
}
