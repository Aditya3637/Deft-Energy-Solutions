import Image from "next/image";

import { IMAGES, creditLine, type ImageKey } from "@/lib/images";
import { cn } from "@/lib/utils";

/** A registered photo with its licence credit. Only keys in lib/images.ts render. */
export function Figure({
  name,
  className,
  imgClassName,
  priority,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  dark,
  linkCredit = true,
  hideCredit = false,
}: {
  name: ImageKey;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  sizes?: string;
  dark?: boolean;
  /** false inside another link (e.g. a card), where a nested <a> isn't allowed. */
  linkCredit?: boolean;
  /** Thumbnails only: the same photo is credited, with links, on the page it leads to and on /credits. */
  hideCredit?: boolean;
}) {
  const img = IMAGES[name];
  const credit = creditLine(img);
  return (
    <figure className={cn("relative overflow-hidden", className)}>
      <Image src={img.src} alt={img.alt} sizes={sizes} priority={priority} placeholder="blur" className={cn("h-full w-full object-cover", imgClassName)} />
      {credit && !hideCredit && (
        <figcaption className={cn("absolute bottom-0 right-0 max-w-full truncate rounded-tl-md px-2 py-0.5 text-[10px]", dark ? "bg-black/60 text-white/80" : "bg-background/80 text-muted-foreground")}>
          {linkCredit ? (
            <a href={img.sourceUrl} target="_blank" rel="noopener noreferrer license" className="hover:underline">{credit}</a>
          ) : (
            credit
          )}
        </figcaption>
      )}
    </figure>
  );
}
