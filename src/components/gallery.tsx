"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { gallery, galleryCategories, type GalleryCategory, type GalleryItem } from "@/content/gallery";
import { ChevronIcon, CloseIcon } from "./icons";

type Filter = "all" | GalleryCategory;

const label = (id: GalleryCategory) => galleryCategories.find((c) => c.id === id)!.label;

/** Very tall phone photographs are cropped a little so that they hold their own in a row. */
const ratio = (item: GalleryItem) => Math.max(0.68, item.src.width / item.src.height);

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

  const photos = items.filter((item) => !item.part);
  const parts = items.filter((item) => item.part);

  const tile = (item: GalleryItem) => (
    <button
      type="button"
      onClick={() => open(items.indexOf(item))}
      aria-label={`Enlarge: ${item.title}`}
      className="group block w-full overflow-hidden"
    >
      <Image
        src={item.src}
        alt=""
        sizes={item.part ? "(min-width: 1024px) 15vw, 30vw" : "(min-width: 1024px) 34vw, 92vw"}
        className={
          item.part
            ? "aspect-square w-full object-contain transition-transform duration-500 group-hover:scale-105"
            : "h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
        }
        style={item.part ? undefined : { aspectRatio: ratio(item) }}
      />
    </button>
  );

  return (
    <section id="gallery" aria-label="Gallery" className="wrap py-14 lg:py-20">
      <div
        role="group"
        aria-label="Filter by category"
        className="-mx-[var(--gutter)] flex gap-x-7 overflow-x-auto border-b border-line px-[var(--gutter)] lg:mx-0 lg:flex-wrap lg:px-0"
      >
        {[{ id: "all" as const, label: "All images" }, ...galleryCategories].map((c) => {
          const count = c.id === "all" ? gallery.length : gallery.filter((g) => g.categories.includes(c.id)).length;
          return (
            <button
              key={c.id}
              type="button"
              aria-pressed={filter === c.id}
              onClick={() => setFilter(c.id)}
              className="-mb-px min-h-12 shrink-0 border-b-[3px] border-transparent font-medium whitespace-nowrap transition-colors hover:text-ink focus-visible:-outline-offset-3 aria-pressed:border-red aria-pressed:text-ink"
            >
              {c.label} <span className="text-[0.85em]">{count}</span>
            </button>
          );
        })}
      </div>
      <p role="status" className="sr-only">
        Showing {items.length} images
      </p>

      {/* Each row fills the width at one shared height, so photographs keep their own proportions. */}
      {photos.length > 0 && (
        <ul className="mt-8 flex flex-wrap gap-x-4 gap-y-9 after:grow-[99] after:content-[''] lg:mt-12 lg:gap-x-6 lg:gap-y-12">
          {photos.map((item) => (
            <li
              key={item.src.src}
              className="basis-[calc(var(--ratio)*12.5rem)] lg:basis-[calc(var(--ratio)*24rem)]"
              style={{ "--ratio": ratio(item), flexGrow: ratio(item) } as CSSProperties}
            >
              {tile(item)}
              <p className="mt-3 leading-snug font-semibold text-ink">{item.title}</p>
              <p className="note mt-1 max-w-sm">{item.caption}</p>
            </li>
          ))}
        </ul>
      )}

      {parts.length > 0 && (
        <ul className="mt-14 grid grid-cols-2 border-t border-l border-line sm:grid-cols-3 lg:mt-20 lg:grid-cols-5">
          {parts.map((item) => (
            <li key={item.src.src} className="border-r border-b border-line">
              <div className="bg-[#eef2f5] px-5">{tile(item)}</div>
              <div className="p-4">
                <p className="leading-snug font-semibold text-ink">{item.title}</p>
                <p className="note mt-0.5">{item.caption}</p>
              </div>
            </li>
          ))}
        </ul>
      )}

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
              className="absolute bottom-3 left-4 grid size-12 place-items-center bg-white/15 transition-colors hover:bg-white hover:text-ink sm:top-1/2 sm:bottom-auto sm:-translate-y-1/2"
            >
              <ChevronIcon className="rotate-180" width={24} height={24} />
            </button>
            <button
              type="button"
              aria-label="Next image"
              onClick={() => step(1)}
              className="absolute right-4 bottom-3 grid size-12 place-items-center bg-white/15 transition-colors hover:bg-white hover:text-ink sm:top-1/2 sm:bottom-auto sm:-translate-y-1/2"
            >
              <ChevronIcon width={24} height={24} />
            </button>
            <button
              type="button"
              aria-label="Close image"
              onClick={() => dialog.current?.close()}
              className="absolute top-3 right-4 grid size-12 place-items-center bg-white/15 transition-colors hover:bg-white hover:text-ink"
            >
              <CloseIcon width={24} height={24} />
            </button>
          </figure>
        )}
      </dialog>
    </section>
  );
}
