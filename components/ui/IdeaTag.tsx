import { ideaLabel } from "@/data/ideas";
import type { Photo } from "@/data/types";

/** "Design idea" label over a stock photo. Renders nothing on photos of AlephPros jobs. */
export function IdeaTag({
  photo,
  className = "top-3 left-3",
}: {
  photo?: Photo;
  className?: string;
}) {
  if (!photo?.idea) return null;
  return (
    <span
      className={`t-caption absolute rounded-xs bg-black/70 px-2 py-1 font-normal text-white ${className}`}
    >
      {ideaLabel}
    </span>
  );
}
