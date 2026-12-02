"use client";

import { useEffect, useState } from "react";
import { company, navItems } from "@/lib/content";

export default function Header() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("home");

  // Solid background once the user scrolls past the top of the hero,
  // and highlight whichever section is currently in view
  useEffect(() => {
    const update = () => {
      setSolid(window.scrollY > 40);

      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom) {
        setActive(navItems[navItems.length - 1].id);
        return;
      }

      const threshold = window.innerHeight * 0.35;
      let current: string = navItems[0].id;
      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= threshold) {
          current = item.id;
        }
      }
      setActive(current);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  // Close mobile menu on Escape / when resizing to desktop
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth > 900 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const cls = ["header", solid && "is-solid", open && "is-open"].filter(Boolean).join(" ");

  return (
    <header className={cls}>
      <div className="container header__inner">
        <a href="#home" className="brand" aria-label={company.name} onClick={() => setOpen(false)}>
          <span className="brand__name">{company.name}</span>
          <span className="brand__sub">Est. 1988</span>
        </a>

        <nav className="nav" aria-label="Primary">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav__link${active === item.id ? " is-active" : ""}`}
              aria-current={active === item.id ? "true" : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="menu-toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <div className="mobile-nav" id="mobile-nav" aria-hidden={!open}>
        <ul>
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={active === item.id ? "is-active" : undefined}
                onClick={() => setOpen(false)}
                tabIndex={open ? 0 : -1}
              >
                {item.label}
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.2" />
                </svg>
              </a>
            </li>
          ))}
        </ul>
        <div className="mobile-nav__contact">
          <a href={`mailto:${company.email}`} tabIndex={open ? 0 : -1}>{company.email}</a>
          <a href={company.phoneHref} tabIndex={open ? 0 : -1}>{company.phone}</a>
        </div>
      </div>
    </header>
  );
}
