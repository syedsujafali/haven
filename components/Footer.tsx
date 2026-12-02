import { company, navItems } from "@/lib/content";
import { Facebook } from "./Icons";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <a href="#home" className="brand">
              <span className="brand__name">{company.name}</span>
            </a>
            <p className="footer__tagline">{company.tagline}</p>
          </div>

          <nav aria-label="Footer">
            <p className="footer__heading">Navigation</p>
            <ul className="footer__links">
              {navItems.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`}>{n.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="footer__heading">Contact</p>
            <div className="footer__contact">
              <a href={`mailto:${company.email}`}>{company.email}</a>
              <a href={company.phoneHref}>{company.phone}</a>
              <a className="footer__fb" href={company.facebook} target="_blank" rel="noopener noreferrer">
                <Facebook /> Facebook
              </a>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <span>
            © {year} {company.name} All rights reserved.
          </span>
        </div>
      </div>
    </footer>
  );
}
