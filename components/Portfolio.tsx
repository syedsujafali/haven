"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { exteriorPhotos, interiorPhotos, type Photo } from "@/lib/images";
import { ArrowLeft, ArrowRight, Close, Expand } from "./Icons";

const categories = [
  { id: "exterior", label: "Exterior Work", photos: exteriorPhotos },
  { id: "interior", label: "Interior Work", photos: interiorPhotos },
] as const;

type CategoryId = (typeof categories)[number]["id"];

export default function Portfolio() {
  const [tab, setTab] = useState<CategoryId>("exterior");
  const [lightbox, setLightbox] = useState<number | null>(null);
  const photos = categories.find((c) => c.id === tab)!.photos;

  const onTabKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      setTab((t) => (t === "exterior" ? "interior" : "exterior"));
    }
  };

  return (
    <section id="portfolio" className="section portfolio" aria-labelledby="portfolio-title">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow" data-index="03" aria-hidden="true" />
            <h2 id="portfolio-title" className="section-title section-head__title">
              Portfolio
            </h2>
          </div>
          <div className="tabs" role="tablist" aria-label="Portfolio categories" onKeyDown={onTabKey}>
            {categories.map((c) => (
              <button
                key={c.id}
                role="tab"
                id={`tab-${c.id}`}
                aria-selected={tab === c.id}
                aria-controls={`panel-${c.id}`}
                tabIndex={tab === c.id ? 0 : -1}
                className="tab"
                onClick={() => setTab(c.id)}
              >
                {c.label}
                <sup>{c.photos.length}</sup>
              </button>
            ))}
          </div>
        </div>

        <div
          key={tab}
          className="gallery"
          role="tabpanel"
          id={`panel-${tab}`}
          aria-labelledby={`tab-${tab}`}
        >
          {photos.map((p, i) => (
            <button
              key={p.src.src}
              type="button"
              className="gallery__item"
              onClick={() => setLightbox(i)}
              aria-label={`View ${p.alt} full size`}
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                placeholder="blur"
                sizes="(max-width: 600px) 48vw, 31vw"
                quality={78}
              />
              <span className="gallery__zoom" aria-hidden="true">
                <Expand />
              </span>
            </button>
          ))}
        </div>
      </div>

      {lightbox !== null && (
        <Lightbox photos={photos} index={lightbox} onChange={setLightbox} onClose={() => setLightbox(null)} />
      )}
    </section>
  );
}

function Lightbox({
  photos,
  index,
  onChange,
  onClose,
}: {
  photos: Photo[];
  index: number;
  onChange: (i: number) => void;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchX = useRef<number | null>(null);
  const total = photos.length;
  const go = useCallback((dir: number) => onChange((index + dir + total) % total), [index, total, onChange]);
  const photo = photos[index];

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const opener = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = prevOverflow;
      opener?.focus();
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, onClose]);

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="Project photograph"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 45) go(dx < 0 ? 1 : -1);
        touchX.current = null;
      }}
    >
      <div className="lightbox__bar">
        <span>
          {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </span>
        <button ref={closeRef} type="button" className="icon-btn" onClick={onClose} aria-label="Close">
          <Close />
        </button>
      </div>

      <div className="lightbox__stage" onClick={(e) => e.target === e.currentTarget && onClose()}>
        <Image key={photo.src.src} src={photo.src} alt={photo.alt} fill sizes="100vw" quality={85} placeholder="blur" />
        <button type="button" className="icon-btn lightbox__nav lightbox__nav--prev" onClick={() => go(-1)} aria-label="Previous photograph">
          <ArrowLeft />
        </button>
        <button type="button" className="icon-btn lightbox__nav lightbox__nav--next" onClick={() => go(1)} aria-label="Next photograph">
          <ArrowRight />
        </button>
      </div>

      <p className="lightbox__caption">{photo.caption ?? ""}</p>
    </div>
  );
}
