
import "./Footer.css";

const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "About Pranashakti", href: "#about-pranashakti" },
  { label: "Understanding Nasya", href: "#understanding-nasya" },
  { label: "Ingredients", href: "#ingredients" },
  { label: "How to Use", href: "#how-to-use" },
  { label: "About Gau Prasad", href: "#about-gau-prasad" },
  { label: "Contact Us", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">

        <div className="footer-brand">
          <a href="#home" className="footer-brand-link">
            <span className="footer-brand-name">
              GAU PRASAD
            </span>

            <span className="footer-brand-product">
              PRANASHAKTI GHRITA NASYA
            </span>
          </a>

          <h3 className="footer-tagline">
            The Wisdom of Ayurveda,
            <br />
            Rooted in Tradition.
          </h3>

          <p className="footer-description">
            An Ayurvedic Ghrita preparation inspired by
            traditional Nasya practices.
          </p>
        </div>

        <div className="footer-index">
          <span className="footer-column-label">
            QUICK LINKS
          </span>

          <nav aria-label="Footer navigation">
            {footerLinks.map((link) => (
              <a key={link.label} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>
        </div>

      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <div className="footer-bottom-inner">
          <p className="footer-copyright">
            © {new Date().getFullYear()} Gau Prasad.
          </p>

          <p className="footer-disclaimer">
            A classical Ayurvedic formulation described in the language
            of tradition. Not intended to diagnose, treat, cure, or
            prevent any disease. Consult a qualified Ayurvedic physician
            before use.
          </p>
        </div>
      </div>

    </footer>
  );
}
