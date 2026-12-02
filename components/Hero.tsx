"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { company } from "@/lib/content";
import { heroSlides } from "@/lib/images";
import { ArrowRight } from "./Icons";

const SLIDE_INTERVAL = 3800;
const total = heroSlides.length;

export default function Hero() {
  const [active, setActive] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);

  useEffect(() => {
    const id = window.setInterval(() => {
      if (document.hidden) return;
      setActive((curr) => {
        setPrev(curr);
        return (curr + 1) % total;
      });
    }, SLIDE_INTERVAL);
    return () => window.clearInterval(id);
  }, []);

  const goTo = (next: number) => {
    if (next === active) return;
    setPrev(active);
    setActive(next);
  };

  return (
    <section id="home" className="hero" aria-label="Home">
      <div className="hero__slides" aria-hidden="true">
        {heroSlides.map((slide, i) => {
          const isActive = i === active;
          const isPrev = i === prev;
          const cls = ["hero__slide", isActive && "is-active", isPrev && "is-prev"]
            .filter(Boolean)
            .join(" ");
          return (
            <div key={slide.src.src} className={cls} data-transition={slide.transition}>
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                priority={i === 0}
                placeholder="blur"
                sizes="100vw"
                quality={80}
                className="hero__img"
                style={slide.position ? { objectPosition: slide.position } : undefined}
              />
            </div>
          );
        })}
      </div>

      <div className="container hero__content">
        <h1 className="hero__title">{company.name}</h1>
        <p className="hero__tagline">{company.tagline}</p>
        <div className="hero__bottom">
          <div className="hero__actions">
            <a href="#portfolio" className="btn btn--light">
              Portfolio <ArrowRight />
            </a>
            <a href="#contact" className="btn btn--ghost-light">
              Contact
            </a>
          </div>

          <div className="hero__indicators" role="tablist" aria-label="Hero slides">
            {heroSlides.map((slide, i) => (
              <button
                key={slide.src.src}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-label={`Show slide ${i + 1} of ${total}`}
                className={`hero__dot${i === active ? " is-active" : ""}`}
                onClick={() => goTo(i)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
