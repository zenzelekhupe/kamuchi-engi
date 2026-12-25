"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { gallery, galleryCategories, type GalleryCategory, type GalleryItem } from "@/content/gallery";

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
        sizes={item.part ? "(min-width: 1024px) 15vw, 30vw" : "(min-width: 1024px) 19rem, 46vw"}
        className={
          item.part
            ? "aspect-square w-full object-contain transition-transform duration-500 group-hover:scale-105"
            : "aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        }
      />
    </button>
  );

  return (
    <section id="gallery" aria-label="Gallery" className="wrap py-14 lg:py-20">
      <div
        role="group"
        aria-label="Filter by category"
        className="-mx-[var(--gutter)] flex gap-2.5 overflow-x-auto px-[var(--gutter)] py-1 lg:mx-0 lg:flex-wrap lg:px-0"
      >
        {[{ id: "all" as const, label: "All images" }, ...galleryCategories].map((c) => {
          const count = c.id === "all" ? gallery.length : gallery.filter((g) => g.categories.includes(c.id)).length;
          return (
            <button
              key={c.id}
              type="button"
              aria-pressed={filter === c.id}
              onClick={() => setFilter(c.id)}
              className="min-h-11 shrink-0 rounded-full border border-navy-200 px-4.5 text-[0.9rem] font-semibold whitespace-nowrap text-ink transition-colors hover:bg-navy-50 aria-pressed:border-navy-800 aria-pressed:bg-navy-800 aria-pressed:text-white"
            >
              {c.label} <span className="font-normal">({count})</span>
            </button>
          );
        })}
      </div>
      <p role="status" className="sr-only">
        Showing {items.length} images
      </p>

      {photos.length > 0 && (
        <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
          {photos.map((item) => (
            <li key={item.src.src} className="card overflow-hidden">
              {tile(item)}
              <div className="p-4 sm:p-5">
                <p className="leading-snug font-bold text-ink">{item.title}</p>
                <p className="note mt-1.5 max-sm:text-[0.82rem]!">{item.caption}</p>
              </div>
            </li>
          ))}
        </ul>
      )}

      {parts.length > 0 && (
        <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-6 lg:grid-cols-5">
          {parts.map((item) => (
            <li key={item.src.src} className="card overflow-hidden">
              <div className="bg-[#eef2f5] px-5">{tile(item)}</div>
              <div className="p-4">
                <p className="leading-snug font-bold text-ink">{item.title}</p>
                <p className="note mt-1">{item.caption}</p>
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
        className="lightbox on-dark m-auto max-h-none max-w-none bg-transparent p-0 text-white backdrop:bg-[rgb(7_21_45/0.97)]"
      >
        {active && index !== null && (
          <figure className="flex h-dvh w-screen flex-col items-center justify-center gap-4 px-4 py-16 sm:px-20">
            <Image
              key={active.src.src}
              src={active.src}
              alt={active.caption}
              sizes="(min-width: 1024px) 900px, 96vw"
              className="min-h-0 w-auto rounded-xl max-w-full object-contain"
              style={{ maxHeight: `min(72dvh, ${Math.round(active.src.height * 1.3)}px)` }}
            />
            <figcaption className="max-w-xl text-center">
              <span className="block t-3 text-ink">{active.title}</span>
              <span className="mt-1 block text-white/80">{active.caption}</span>
              <span className="mt-1 block note text-white/60">
                {active.categories.map(label).join(", ")}. Image {index + 1} of {items.length}
              </span>
            </figcaption>
            <button
              type="button"
              aria-label="Previous image"
              onClick={() => step(-1)}
              className="absolute bottom-3 left-4 grid size-12 place-items-center rounded-full border border-white/30 bg-navy-900 transition-colors hover:border-red hover:bg-red sm:top-1/2 sm:bottom-auto sm:-translate-y-1/2"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              type="button"
              aria-label="Next image"
              onClick={() => step(1)}
              className="absolute right-4 bottom-3 grid size-12 place-items-center rounded-full border border-white/30 bg-navy-900 transition-colors hover:border-red hover:bg-red sm:top-1/2 sm:bottom-auto sm:-translate-y-1/2"
            >
              <ChevronRight size={24} />
            </button>
            <button
              type="button"
              aria-label="Close image"
              onClick={() => dialog.current?.close()}
              className="absolute top-3 right-4 grid size-12 place-items-center rounded-full border border-white/30 bg-navy-900 transition-colors hover:border-red hover:bg-red"
            >
              <X size={24} />
            </button>
          </figure>
        )}
      </dialog>
    </section>
  );
}
