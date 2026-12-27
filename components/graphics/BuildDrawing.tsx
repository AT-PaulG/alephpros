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
  // Three-story commercial building with a glazed storefront and canopy.
  commercial: (
    <>
      <path d="M10 300h580" />
      <path d="M90 300V70h330v230M82 70h346M82 60h346v10M82 60v10" />
      <path d="M90 140h330M90 212h330" />
      <path d="M112 84h58v42h-58zM184 84h58v42h-58zM256 84h58v42h-58zM328 84h70v42h-70z" />
      <path d="M112 154h58v44h-58zM184 154h58v44h-58zM256 154h58v44h-58zM328 154h70v44h-70z" />
      <path d="M141 84v42M213 84v42M285 84v42M363 84v42M141 154v44M213 154v44M285 154v44M363 154v44" />
      <path d="M104 232h302v68M104 232v68M154 232v68M204 232v68M306 232v68M356 232v68" />
      <path d="M255 244v56M204 244h102M96 226h318" />
      <path d="M420 172h90v128M420 162h98v10M438 196h54v40h-54zM438 252h54v48h-54z" />
      <path d="M150 60V44h44v16M290 60V38h60v22" />
      <path d="M90 326h420M90 319v14M420 319v14M510 319v14" />
      <path d="M548 60v240M541 60h14M541 140h14M541 212h14M541 300h14" />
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
