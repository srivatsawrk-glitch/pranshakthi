
import { ArrowUpRight } from "lucide-react";
import "./Quality.css";

const qualityStandards = [
  {
    number: "01",
    title: "Raw Material Selection",
    description:
      "Quality-conscious raw material selection.",
  },
  {
    number: "02",
    title: "Controlled Processes",
    description:
      "Controlled formulation processes.",
  },
  {
    number: "03",
    title: "Hygienic Manufacturing",
    description:
      "Hygienic manufacturing practices.",
  },
  {
    number: "04",
    title: "Packaging & Storage",
    description:
      "Appropriate packaging and storage.",
  },
  {
    number: "05",
    title: "Batch Documentation",
    description:
      "Batch-wise documentation and traceability.",
  },
  {
    number: "06",
    title: "Regulatory Compliance",
    description:
      "Compliance with applicable regulatory requirements.",
  },
];

export default function Quality() {
  return (
    <section className="quality-section" id="quality">
      <div className="quality-side-label">
        NO. 06 — QUALITY & MANUFACTURING
      </div>

      <div className="quality-container">
        {/* SECTION HEADING */}

        <div className="quality-heading">
          <div className="quality-eyebrow">
            <span className="quality-eyebrow-square" />
            <span>QUALITY & MANUFACTURING</span>
          </div>

          <h2>
            OUR
            <br />
            COMMITMENT
            <br />
            TO <span>QUALITY.</span>
          </h2>

          <p className="quality-intro">
            At Gau Prasad, quality is an essential part of our
            product philosophy.
          </p>

          <p className="quality-description">
            From raw material handling to formulation and packaging,
            we focus on maintaining appropriate manufacturing
            practices and product quality.
          </p>

          <div className="quality-heading-footer">
            <span className="quality-heading-line" />
            <span>GAU PRASAD / PRANASHAKTI</span>
          </div>
        </div>

        {/* QUALITY STANDARDS */}

        <div className="quality-content">
          <div className="quality-list-header">
            <span>OUR MANUFACTURING APPROACH</span>
            <span>06 STANDARDS</span>
          </div>

          <div className="quality-list">
            {qualityStandards.map((item) => (
              <article
                className="quality-item"
                key={item.number}
              >
                <span className="quality-number">
                  {item.number}
                </span>

                <div className="quality-item-content">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>

                <span className="quality-item-mark">↗</span>
              </article>
            ))}
          </div>

          {/* MANUFACTURER DETAILS */}

          <div className="quality-manufacturer">
            <div className="quality-manufacturer-top">
              <span className="quality-manufacturer-label">
                MANUFACTURED BY
              </span>

              <span className="quality-manufacturer-number">
                01
              </span>
            </div>

            <h3>
              Gau Prasad Panchagavya
              <br />
              Products Private Limited
            </h3>

            <div className="quality-manufacturer-divider" />

            <p>
              B-38, KSSIDC, Gamanagatti Industrial Estate,
              Gamanagatti, Hubballi – 580 025,
              Karnataka, India.
            </p>

            <a
              href="https://gauprasad.in"
              target="_blank"
              rel="noopener noreferrer"
              className="quality-company-link"
            >
              <span>VISIT GAU PRASAD</span>
              <ArrowUpRight size={17} strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
