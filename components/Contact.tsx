import Image from "next/image";
import { company } from "@/lib/content";
import { siteImages } from "@/lib/images";
import ContactForm from "./ContactForm";
import Reveal from "./Reveal";

export default function Contact() {
  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="container contact__grid">
        <Reveal className="contact__portrait">
          <Image
            src={siteImages.owner}
            alt="Christopher Clark, President of Haven Construction"
            fill
            placeholder="blur"
            sizes="(max-width: 900px) 92vw, 40vw"
          />
        </Reveal>

        <Reveal className="contact__info" delay={120}>
          <span className="eyebrow" data-index="05">Contact</span>
          <h2 id="contact-title" className="contact__name">
            {company.owner}
          </h2>
          <p className="contact__role">{company.title}</p>

          <dl className="contact__details">
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${company.email}`}>{company.email}</a>
              </dd>
            </div>
            <div>
              <dt>Phone</dt>
              <dd>
                <a href={company.phoneHref}>{company.phone}</a>
              </dd>
            </div>
            <div>
              <dt>Facebook</dt>
              <dd>
                <a href={company.facebook} target="_blank" rel="noopener noreferrer">
                  havenconstructioninc
                </a>
              </dd>
            </div>
          </dl>

          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
