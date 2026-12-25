"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { gallery, galleryCategories, type GalleryCategory } from "@/content/gallery";
import { ChevronIcon, CloseIcon } from "./icons";

type Filter = "all" | GalleryCategory;

const label = (id: GalleryCategory) => galleryCategories.find((c) => c.id === id)!.label;

export function Gallery() {
  const [filter, setFilter] = useState<Filter>("all");
  const [index, setIndex] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  // Lets other pages link to a category, for example /projects#engineering-components.
  useEffect(() => {
    const apply = () => {
      const match = galleryCategories.find((c) => `#${c.id}` === window.location.hash);
      if (!match) return;
      setFilter(match.id);
      document.getElementById("gallery")?.scrollIntoView();
    };
    apply();
    window.addEventListener("hashchange", apply);
    return () => window.removeEventListener("hashchange", apply);
  }, []);

  const items = filter === "all" ? gallery : gallery.filter((g) => g.categories.includes(filter));
  const active = index === null ? null : items[index];

  const open = (i: number) => {
    setIndex(i);
    dialog.current?.showModal();
  };
  const step = (by: number) => setIndex((i) => (i === null ? i : (i + by + items.length) % items.length));
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") step(1);
    if (e.key === "ArrowLeft") step(-1);
  };

  return (
    <section id="gallery" aria-label="Gallery" className="wrap py-16 lg:py-24">
      <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
        {[{ id: "all" as const, label: "All images" }, ...galleryCategories].map((c) => {
          const count = c.id === "all" ? gallery.length : gallery.filter((g) => g.categories.includes(c.id)).length;
          return (
            <button
              key={c.id}
              type="button"
              aria-pressed={filter === c.id}
              onClick={() => setFilter(c.id)}
              className="min-h-11 border border-line px-4 py-2 text-left text-[0.98rem] leading-tight font-medium text-ink transition-colors hover:border-ink aria-pressed:border-blue aria-pressed:bg-blue aria-pressed:text-white"
            >
              {c.label} <span>({count})</span>
            </button>
          );
        })}
      </div>
      <p role="status" className="sr-only">
        Showing {items.length} images
      </p>

      <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
        {items.map((item, i) => (
          <li key={item.src.src}>
            <button
              type="button"
              onClick={() => open(i)}
              aria-label={`Enlarge: ${item.title}`}
              className="group block w-full overflow-hidden bg-mist"
            >
              <Image
                src={item.src}
                alt=""
                sizes="(min-width: 1024px) 300px, (min-width: 768px) 31vw, 46vw"
                className={`aspect-square w-full transition-transform duration-500 group-hover:scale-[1.04] ${item.part ? "object-contain" : "object-cover"}`}
              />
            </button>
            <p className="mt-3 leading-snug font-semibold text-ink">{item.title}</p>
            <p className="mt-1 text-[0.95rem] leading-snug">{item.caption}</p>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label={active ? active.title : "Image"}
        onKeyDown={onKeyDown}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        className="lightbox on-dark m-auto max-h-none max-w-none bg-transparent p-0 text-white backdrop:bg-[rgb(20_23_28/0.97)]"
      >
        {active && index !== null && (
          <figure className="flex h-dvh w-screen flex-col items-center justify-center gap-4 px-4 py-16 sm:px-20">
            <Image
              key={active.src.src}
              src={active.src}
              alt={active.caption}
              sizes="(min-width: 1024px) 900px, 96vw"
              className="min-h-0 w-auto max-w-full object-contain"
              style={{ maxHeight: `min(72dvh, ${Math.round(active.src.height * 1.3)}px)` }}
            />
            <figcaption className="max-w-xl text-center">
              <span className="block text-[1.15rem] font-semibold">{active.title}</span>
              <span className="mt-1 block text-[#d3d8df]">{active.caption}</span>
              <span className="mt-1 block text-[0.93rem] text-[#aab1bb]">
                {active.categories.map(label).join(", ")}. Image {index + 1} of {items.length}
              </span>
            </figcaption>
            <button
              type="button"
              aria-label="Previous image"
              onClick={() => step(-1)}
              className="absolute bottom-3 left-4 grid size-12 place-items-center bg-white/15 hover:bg-white hover:text-ink sm:top-1/2 sm:bottom-auto sm:-translate-y-1/2"
            >
              <ChevronIcon className="rotate-180" width={24} height={24} />
            </button>
            <button
              type="button"
              aria-label="Next image"
              onClick={() => step(1)}
              className="absolute right-4 bottom-3 grid size-12 place-items-center bg-white/15 hover:bg-white hover:text-ink sm:top-1/2 sm:bottom-auto sm:-translate-y-1/2"
            >
              <ChevronIcon width={24} height={24} />
            </button>
            <button
              type="button"
              aria-label="Close image"
              onClick={() => dialog.current?.close()}
              className="absolute top-3 right-4 grid size-12 place-items-center bg-white/15 hover:bg-white hover:text-ink"
            >
              <CloseIcon width={24} height={24} />
            </button>
          </figure>
        )}
      </dialog>
    </section>
  );
}
