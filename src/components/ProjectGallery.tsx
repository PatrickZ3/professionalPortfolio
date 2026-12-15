"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useRef, useState, type KeyboardEvent, type TouchEvent } from "react";
import type { Project, Slide } from "@/content/projects";

/** One slide filling the 2:1 frame. See ImageLayout for the three modes. */
function SlideView({ slide, color, eager }: { slide: Slide; color: string; eager: boolean }) {
  // A pale wash of the project's own colour behind contained and phone shots.
  const panel = { backgroundColor: `color-mix(in srgb, ${color} 10%, var(--color-panel))` };

  if (slide.layout === "phones") {
    return (
      <div className="flex h-full items-center justify-center gap-[4%] px-[6%]" style={panel}>
        {slide.images.slice(0, 3).map((img) => (
          <div key={img.src} className="relative h-[86%] aspect-[780/1688]">
            <Image
              src={img.src}
              alt={img.alt}
              fill
              priority={eager}
              sizes="(min-width: 900px) 180px, 28vw"
              className="rounded-[10px] object-cover object-top shadow-[0_6px_20px_rgb(20_24_60/0.16)]"
            />
          </div>
        ))}
      </div>
    );
  }

  const img = slide.images[0];
  return (
    <div className="relative h-full" style={slide.layout === "contain" ? panel : undefined}>
      <Image
        src={img.src}
        alt={img.alt}
        fill
        priority={eager}
        sizes="(min-width: 900px) 744px, 100vw"
        className={slide.layout === "contain" ? "object-contain p-[3%]" : "object-cover object-top"}
      />
    </div>
  );
}

const arrow =
  "absolute top-1/2 z-10 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-surface/90 text-ink shadow-tab backdrop-blur hover:bg-surface";

/**
 * The screenshot frame on a project page. With several slides it becomes a
 * carousel: arrow buttons on the image, dots below, ←/→ keys and swipe.
 */
export default function ProjectGallery({ project }: { project: Project }) {
  const { slides, name, color } = project;
  const [index, setIndex] = useState(0);
  const touchX = useRef<number | null>(null);
  const count = slides.length;
  if (count === 0) return null;

  // Relative moves use the latest index, so quick repeated clicks all count.
  const step = (delta: number) => setIndex((i) => (i + delta + count) % count);
  const many = count > 1;

  const onKeyDown = (e: KeyboardEvent) => {
    if (!many) return;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      step(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      step(1);
    }
  };
  const onTouchStart = (e: TouchEvent) => (touchX.current = e.touches[0].clientX);
  const onTouchEnd = (e: TouchEvent) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
  };

  return (
    <section
      aria-roledescription={many ? "carousel" : undefined}
      aria-label={`${name} screenshots`}
      onKeyDown={onKeyDown}
      className="flex flex-col gap-3"
    >
      <div
        className="relative aspect-[2/1] w-full overflow-hidden rounded-[14px] border border-line"
        onTouchStart={many ? onTouchStart : undefined}
        onTouchEnd={many ? onTouchEnd : undefined}
      >
        {slides.map((slide, i) => (
          <div
            key={i}
            role={many ? "group" : undefined}
            aria-roledescription={many ? "slide" : undefined}
            aria-label={many ? `${i + 1} of ${count}` : undefined}
            aria-hidden={i !== index}
            inert={i !== index}
            data-active={i === index}
            className="gallery-slide absolute inset-0"
          >
            <SlideView slide={slide} color={color} eager={i === 0} />
          </div>
        ))}

        {many && (
          <>
            <button type="button" onClick={() => step(-1)} aria-label="Previous screenshots" className={`${arrow} left-3`}>
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <button type="button" onClick={() => step(1)} aria-label="Next screenshots" className={`${arrow} right-3`}>
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      {many && (
        <div className="flex items-center justify-center gap-1">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show screenshots ${i + 1} of ${count}`}
              aria-current={i === index ? "true" : undefined}
              className="group flex size-6 items-center justify-center rounded-full"
            >
              <span
                className={`block h-2 rounded-full transition-all ${
                  i === index ? "w-5 bg-ink" : "w-2 bg-line-strong group-hover:bg-muted"
                }`}
              />
            </button>
          ))}
          <p className="sr-only" aria-live="polite">
            Showing screenshots {index + 1} of {count}
          </p>
        </div>
      )}
    </section>
  );
}
