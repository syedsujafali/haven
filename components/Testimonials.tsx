"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { testimonials, testimonialsHeading, type Testimonial } from "@/lib/content";
import { ArrowLeft, ArrowRight } from "./Icons";

const INTERVAL = 7000;
const total = testimonials.length;

function usePerView() {
  const [perView, setPerView] = useState(2);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 900px)");
    const update = () => setPerView(mq.matches ? 1 : 2);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return perView;
}

export default function Testimonials() {
  const perView = usePerView();
  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [paused, setPaused] = useState(false);
  const [expanded, setExpanded] = useState<number | null>(null);
  const touchX = useRef<number | null>(null);

  // Clone the first `perView` slides at the end for a seamless loop
  const slides = [...testimonials, ...testimonials.slice(0, perView)];

  const next = useCallback(() => {
    setExpanded(null);
    setAnimate(true);
    setIndex((i) => i + 1);
  }, []);

  const prev = useCallback(() => {
    setExpanded(null);
    setIndex((i) => {
      if (i > 0) {
        setAnimate(true);
        return i - 1;
      }
      // Jump (without animation) to the cloned position, then animate back one step
      setAnimate(false);
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          setAnimate(true);
          setIndex(total - 1);
        })
      );
      return total;
    });
  }, []);

  const goTo = (i: number) => {
    setExpanded(null);
    setAnimate(true);
    setIndex(i);
  };

  const onTransitionEnd = (e: React.TransitionEvent) => {
    if (e.target !== e.currentTarget) return;
    if (index >= total) {
      setAnimate(false);
      setIndex(index - total);
    }
  };

  // Reset position if layout changes between 1 and 2 per view
  useEffect(() => {
    setAnimate(false);
    setIndex((i) => i % total);
  }, [perView]);

  // Autoplay
  useEffect(() => {
    if (paused || expanded !== null) return;
    const id = window.setInterval(() => {
      if (!document.hidden) next();
    }, INTERVAL);
    return () => window.clearInterval(id);
  }, [paused, expanded, next]);

  const current = index % total;

  return (
    <section id="testimonials" className="section testimonials" aria-labelledby="testimonials-title">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow" data-index="04">Testimonials</span>
            <h2 id="testimonials-title" className="section-title section-head__title testimonials__title">
              {testimonialsHeading}
            </h2>
          </div>
          <div className="carousel__controls">
            <button type="button" className="icon-btn" onClick={prev} aria-label="Previous testimonial">
              <ArrowLeft />
            </button>
            <span className="carousel__count" aria-hidden="true">
              {String(current + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
            <button type="button" className="icon-btn" onClick={next} aria-label="Next testimonial">
              <ArrowRight />
            </button>
          </div>
        </div>

        <div
          className="carousel"
          role="region"
          aria-roledescription="carousel"
          aria-label="Customer testimonials"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node) && setPaused(false)}
          onTouchStart={(e) => {
            touchX.current = e.touches[0].clientX;
            setPaused(true);
          }}
          onTouchEnd={(e) => {
            if (touchX.current !== null) {
              const dx = e.changedTouches[0].clientX - touchX.current;
              if (Math.abs(dx) > 40) (dx < 0 ? next : prev)();
            }
            touchX.current = null;
            setPaused(false);
          }}
        >
          <div
            className={`carousel__track${animate ? " is-animating" : ""}`}
            style={{ transform: `translate3d(${(-index * 100) / perView}%, 0, 0)` }}
            onTransitionEnd={onTransitionEnd}
            aria-live={paused ? "polite" : "off"}
          >
            {slides.map((t, i) => {
              const visible = i >= index && i < index + perView;
              return (
                <div
                  key={`${t.name}-${i}`}
                  className="carousel__slide"
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${(i % total) + 1} of ${total}`}
                  aria-hidden={!visible}
                >
                  <Quote
                    t={t}
                    focusable={visible}
                    expanded={expanded === i}
                    onToggle={() => setExpanded((e) => (e === i ? null : i))}
                  />
                </div>
              );
            })}
          </div>
        </div>

        <div className="carousel__dots">
          {testimonials.map((t, i) => (
            <button
              key={t.name}
              type="button"
              className="carousel__dot"
              aria-label={`Show testimonial from ${t.name}`}
              aria-current={current === i}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function Quote({
  t,
  expanded,
  focusable,
  onToggle,
}: {
  t: Testimonial;
  expanded: boolean;
  focusable: boolean;
  onToggle: () => void;
}) {
  const ref = useRef<HTMLQuoteElement>(null);
  const [overflows, setOverflows] = useState(false);
  const [fullHeight, setFullHeight] = useState<number>(0);

  // Detect whether the quote is longer than the clamped height
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      setFullHeight(el.scrollHeight);
      if (!expanded) setOverflows(el.scrollHeight > el.clientHeight + 4);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [expanded]);

  const clamped = overflows && !expanded;

  return (
    <figure className="quote" style={{ margin: 0 }}>
      <blockquote
        ref={ref}
        className={`quote__text${!expanded ? " is-clamped" : ""}${clamped ? " is-faded" : ""}`}
        style={{ margin: 0, ...(expanded ? { maxHeight: fullHeight || undefined } : {}) }}
      >
        {t.paragraphs.map((p) => (
          <p key={p.slice(0, 20)}>{p}</p>
        ))}
      </blockquote>
      {(overflows || expanded) && (
        <button
          type="button"
          className="quote__more"
          onClick={onToggle}
          aria-expanded={expanded}
          tabIndex={focusable ? 0 : -1}
        >
          {clamped ? "Read more" : "Read less"}
        </button>
      )}
      <figcaption className="quote__footer">{t.name}</figcaption>
    </figure>
  );
}
