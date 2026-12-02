import Image from "next/image";
import { services } from "@/lib/images";
import Reveal from "./Reveal";
import { ArrowRight } from "./Icons";

export default function Services() {
  return (
    <section id="services" className="section services" aria-labelledby="services-title">
      <div className="container">
        <Reveal className="section-head">
          <div>
            <span className="eyebrow" data-index="02" aria-hidden="true" />
            <h2 id="services-title" className="section-title section-head__title">
              Services
            </h2>
          </div>
        </Reveal>

        <div className="services__grid">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 90}>
              <a href="#portfolio" className="service">
                <div className="service__media">
                  <Image
                    src={s.image}
                    alt={s.title}
                    fill
                    placeholder="blur"
                    sizes="(max-width: 1024px) 48vw, 24vw"
                    style={{ objectPosition: s.position }}
                  />
                </div>
                <div className="service__meta">
                  <span className="service__num">0{i + 1}</span>
                  <h3 className="service__title">{s.title}</h3>
                  <span className="service__arrow">
                    <ArrowRight />
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
