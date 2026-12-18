
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import "./UnderstandingNasya.css";

export default function UnderstandingNasya() {
  return (
    <section
      className="understanding-nasya-section"
      id="understanding-nasya"
    >
      <div className="understanding-nasya-side-label">
        NO. 03 — UNDERSTANDING NASYA
      </div>

      <div className="understanding-nasya-container">

        {/* LEFT — SECTION HEADING */}

        <div className="understanding-nasya-heading">
          <div className="understanding-nasya-eyebrow">
            <span className="understanding-nasya-eyebrow-square" />
            <span>UNDERSTANDING NASYA</span>
          </div>

          <h2>
            WHAT IS
            <br />
            <span>NASYA?</span>
          </h2>

          <div className="understanding-nasya-heading-bottom">

            <span className="understanding-nasya-heading-caption">
              THE TRADITIONAL AYURVEDIC PRACTICE
            </span>
          </div>
        </div>

        {/* RIGHT — CONTENT */}

        <div className="understanding-nasya-content">

          {/* WHAT IS NASYA */}

          <div className="understanding-nasya-block">
            <span className="understanding-nasya-label">
              01 / WHAT IS NASYA?
            </span>

            <p className="understanding-nasya-lead">
              Nasya is a traditional Ayurvedic procedure involving
              the administration of suitable preparations through
              the nasal passages.
            </p>

            <p className="understanding-nasya-paragraph">
              In Ayurveda, the nasal route is traditionally referred
              to as an important route for administering specific
              preparations.
            </p>

            <p className="understanding-nasya-paragraph">
              Nasya is traditionally selected according to an
              individual's constitution, health condition, age and
              other considerations.
            </p>
          </div>

          {/* CLASSICAL AYURVEDA */}

          <div className="understanding-nasya-classical">
            <div className="understanding-nasya-classical-header">
              <span className="understanding-nasya-label">
                02 / NASYA IN CLASSICAL AYURVEDA
              </span>

              <span className="understanding-nasya-classical-number">
                02
              </span>
            </div>

            <p className="understanding-nasya-classical-lead">
              Nasya is described in classical Ayurvedic texts,
              including Charaka Samhita and Sushruta Samhita.
            </p>

            <div className="understanding-nasya-texts">
              <div className="understanding-nasya-text-item">
                <span>CLASSICAL TEXT — 01</span>
                <h3>Charaka Samhita</h3>
              </div>

              <div className="understanding-nasya-text-item">
                <span>CLASSICAL TEXT — 02</span>
                <h3>Sushruta Samhita</h3>
              </div>
            </div>

            <p className="understanding-nasya-paragraph">
              These texts discuss different types of Nasya, their
              methods of administration and their appropriate
              applications.
            </p>
          </div>

          {/* PROFESSIONAL GUIDANCE */}

          <div className="understanding-nasya-guidance">
            <span className="understanding-nasya-guidance-symbol">
              !
            </span>

            <div className="understanding-nasya-guidance-content">
              <span className="understanding-nasya-label">
                PROFESSIONAL GUIDANCE
              </span>

              <p>
                The practice is traditionally performed under the
                guidance of a qualified Ayurvedic practitioner.
              </p>
            </div>
          </div>

          {/* LINK */}

          <Link
            href="#how-to-use"
            className="understanding-nasya-link"
          >
            <span>EXPLORE USAGE GUIDANCE</span>
            <ArrowUpRight size={17} strokeWidth={1.5} />
          </Link>

        </div>
      </div>
    </section>
  );
}
