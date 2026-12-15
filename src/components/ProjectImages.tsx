import Image from "next/image";
import type { Project } from "@/content/projects";

const frame = "relative aspect-[2/1] w-full overflow-hidden rounded-[14px] border border-line";

/** The 2:1 screenshot frame on a project page. See ImageLayout for the three modes. */
export default function ProjectImages({ project }: { project: Project }) {
  const { images, layout, color } = project;
  if (images.length === 0) return null;

  // A pale wash of the project's own colour behind contained shots.
  const panel = { backgroundColor: `color-mix(in srgb, ${color} 10%, #F4F5F8)` };

  if (layout === "phones") {
    return (
      <div className={`${frame} flex items-center justify-center gap-[4%] px-[6%]`} style={panel}>
        {images.slice(0, 3).map((img, i) => (
          <div key={img.src} className="relative h-[86%] aspect-[780/1688]">
            <Image
              src={img.src}
              alt={img.alt}
              fill
              priority={i === 0}
              sizes="(min-width: 900px) 180px, 28vw"
              className="rounded-[10px] object-cover object-top shadow-[0_6px_20px_rgb(20_24_60/0.16)]"
            />
          </div>
        ))}
      </div>
    );
  }

  const img = images[0];
  if (layout === "contain") {
    return (
      <div className={frame} style={panel}>
        <Image
          src={img.src}
          alt={img.alt}
          fill
          priority
          sizes="(min-width: 900px) 744px, 100vw"
          className="object-contain p-[3%]"
        />
      </div>
    );
  }

  return (
    <div className={frame}>
      <Image
        src={img.src}
        alt={img.alt}
        fill
        priority
        sizes="(min-width: 900px) 744px, 100vw"
        className="object-cover object-top"
      />
    </div>
  );
}
