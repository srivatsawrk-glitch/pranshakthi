
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import "./Philosophy.css";

export default function Philosophy() {
  return (
    <section
      className="philosophy-section"
      id="philosophy"
    >
      {/* Vertical Side Label */}
      <div className="philosophy-side-label">
        NO. 02 — OUR PHILOSOPHY
      </div>

      <div className="philosophy-container">

        {/* Left Column */}
        <div className="philosophy-heading">

          <div className="philosophy-eyebrow">
            <span className="philosophy-eyebrow-square" />
            <span>OUR PHILOSOPHY</span>
          </div>

          <h2>
            TRADITION
            <br />
            WITH TRUST.
            <br />
            AYURVEDA
            <br />
            WITH
            <br />
            RESPONSIBILITY.
          </h2>

        </div>

        {/* Right Column */}
        <div className="philosophy-content">

          <p className="philosophy-lead">
            At Gau Prasad, we believe that traditional
            Ayurvedic knowledge deserves thoughtful
            preservation and responsible application.
          </p>

          {/* Highlighted Statement */}
          <div className="philosophy-highlight">
            <p>
              Pranashakti Ghrita Nasya reflects our commitment
              to bringing traditional Ayurvedic preparations
              to modern households while maintaining respect
              for classical practices.
            </p>
          </div>

          {/* CTA */}
          <Link
            href="#about-gau-prasad"
            className="philosophy-link"
          >
            <span>DISCOVER THE GAU PRASAD APPROACH TO AYURVEDA</span>
            <ArrowUpRight size={17} strokeWidth={1.5} />
          </Link>

        </div>

      </div>
    </section>
  );
}
