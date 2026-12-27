import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { type VideoPhoto, videoHref, videoInfo } from "@/lib/gallery";

/** Stills that open each video's own page. */
export function VideoCards({ videos }: { videos: VideoPhoto[] }) {
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4 lg:gap-x-6">
      {videos.map((p) => (
        <li key={p.src}>
          <Link href={videoHref(p)} className="group block">
            <span className="relative block aspect-[4/5] overflow-hidden bg-black">
              <Image
                src={p.src}
                overrideSrc={p.src}
                alt={p.alt}
                fill
                sizes="(min-width: 1024px) 20vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <span className="t-caption absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-xs bg-black/75 px-2 py-1 text-white">
                <Icon name="play" size={14} />
                {Math.round(videoInfo(p).seconds)} sec
              </span>
            </span>
            <span className="mt-2 block font-semibold text-[14px] leading-snug group-hover:underline">
              {p.title}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
