import Image from "next/image";
import { story } from "@/lib/content";
import { siteImages } from "@/lib/images";
import Reveal from "./Reveal";

export default function Story() {
  return (
    <section id="our-story" className="section story" aria-labelledby="story-title">
      <div className="container story__grid">
        <Reveal className="story__media">
          <div className="story__main">
            <Image
              src={siteImages.storyMain}
              alt="Historic home restored by Haven Construction"
              fill
              placeholder="blur"
              sizes="(max-width: 900px) 92vw, 46vw"
            />
          </div>
          <div className="story__inset">
            <Image
              src={siteImages.storyInset}
              alt="Haven Construction residence"
              fill
              placeholder="blur"
              sizes="(max-width: 900px) 55vw, 26vw"
            />
          </div>
        </Reveal>

        <Reveal className="story__text" delay={120}>
          <span className="eyebrow" data-index="01">Our Story</span>
          <h2 id="story-title" className="story__title">
            {story.heading}
          </h2>
          <div className="story__body">
            {story.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
