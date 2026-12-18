
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import "./AboutGauPrasad.css";

const missionItems = [
  "To develop authentic Panchagavya and Ayurvedic products.",
  "To preserve and promote traditional Indian knowledge.",
  "To encourage the responsible use of cow-based resources.",
  "To support indigenous cow protection and sustainability.",
  "To make quality traditional products accessible to society.",
];

const values = [
  "AUTHENTICITY",
  "TRADITION",
  "QUALITY",
  "SUSTAINABILITY",
  "TRUST",
];

export default function AboutGauPrasad() {
  return (
    <section className="about-gau-section" id="about-gau-prasad">
      <div className="about-gau-side-label">
        NO. 07 — ABOUT GAU PRASAD
      </div>

      <div className="about-gau-container">

        {/* INTRODUCTION */}

        <div className="about-gau-heading">
          <div className="about-gau-eyebrow">
            <span className="about-gau-eyebrow-square" />
            <span>THE COMPANY BEHIND PRANASHAKTI</span>
          </div>

          <h2>
            BRINGING
            <br />
            TRADITIONAL
            <br />
            INDIAN WISDOM
            <br />
            INTO <span>EVERYDAY LIFE.</span>
          </h2>
        </div>

        <div className="about-gau-introduction">
          <span className="about-gau-label">
            ABOUT GAU PRASAD
          </span>

          <p className="about-gau-lead">
            Gau Prasad Panchagavya Products Private Limited is
            dedicated to developing and manufacturing Ayurvedic
            and Panchagavya-based products inspired by India's
            traditional knowledge systems.
          </p>

          <p>
            Our journey is rooted in the belief that indigenous
            cows and their traditional contributions have an
            important place in Indian culture, agriculture and
            wellness practices.
          </p>

          <p>
            We work towards developing authentic cow-based
            products using traditional ingredients and
            responsible manufacturing practices.
          </p>

          <Link
            href="#contact"
            className="about-gau-link"
          >
            <span>CONNECT WITH GAU PRASAD</span>
            <ArrowUpRight size={17} strokeWidth={1.5} />
          </Link>
        </div>

        {/* VISION AND MISSION */}

        <div className="about-gau-purpose">

          <article className="about-gau-vision">
            <div className="about-gau-purpose-top">
              <span className="about-gau-label">
                OUR VISION
              </span>
              <span className="about-gau-purpose-number">
                01
              </span>
            </div>

            <h3>
              A VISION ROOTED
              <br />
              IN <span>TRADITION.</span>
            </h3>

            <p>
              To promote traditional Ayurvedic and Panchagavya
              knowledge while contributing towards the
              sustainability and self-reliance of indigenous cows.
            </p>
          </article>

          <article className="about-gau-mission">
            <div className="about-gau-purpose-top">
              <span className="about-gau-label">
                OUR MISSION
              </span>
              <span className="about-gau-purpose-number">
                02
              </span>
            </div>

            <h3>
              WHAT WE
              <br />
              <span>WORK TOWARDS.</span>
            </h3>

            <div className="about-gau-mission-list">
              {missionItems.map((item, index) => (
                <div
                  className="about-gau-mission-item"
                  key={index}
                >
                  <span>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p>{item}</p>
                </div>
              ))}
            </div>
          </article>

        </div>

        {/* VALUES */}

        <div className="about-gau-values">
          <div className="about-gau-values-heading">
            <div>
              <span className="about-gau-label">
                WHAT GUIDES US
              </span>

              <h3>
                OUR <span>VALUES.</span>
              </h3>
            </div>

            <span className="about-gau-values-count">
              05 PRINCIPLES
            </span>
          </div>

          <div className="about-gau-values-list">
            {values.map((value, index) => (
              <div
                className="about-gau-value"
                key={value}
              >
                <span>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h4>{value}</h4>
              </div>
            ))}
          </div>
        </div>

        {/* FOOTER SIGNATURE */}

        <div className="about-gau-footer">
          <span className="about-gau-footer-line" />
          <p>
            GAU PRASAD PANCHAGAVYA PRODUCTS PRIVATE LIMITED
          </p>
        </div>

      </div>
    </section>
  );
}
