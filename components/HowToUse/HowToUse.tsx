
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import "./HowToUse.css";

const instructions = [
  {
    number: "01",
    title: "Read the Product Label",
    description:
      "Read the product label carefully before use.",
  },
  {
    number: "02",
    title: "Consult a Practitioner",
    description:
      "Consult a qualified Ayurvedic practitioner.",
  },
  {
    number: "03",
    title: "Follow the Recommended Method",
    description:
      "Follow the recommended dosage and administration method.",
  },
  {
    number: "04",
    title: "Do Not Exceed Recommended Usage",
    description:
      "Do not exceed the recommended usage.",
  },
  {
    number: "05",
    title: "Store as Instructed",
    description:
      "Store the product according to the instructions on the packaging.",
  },
];

export default function HowToUse() {
  return (
    <section className="how-to-use-section" id="how-to-use">
      <div className="how-to-use-side-label">
        NO. 05 — USAGE GUIDANCE
      </div>

      <div className="how-to-use-container">
        <div className="how-to-use-heading">
          <div className="how-to-use-eyebrow">
            <span className="how-to-use-eyebrow-square" />
            <span>HOW TO USE</span>
          </div>

          <h2>
            FOLLOW
            <br />
            THE RIGHT
            <br />
            <span>GUIDANCE.</span>
          </h2>

          <p className="how-to-use-intro">
            Nasya administration requires appropriate preparation,
            technique and consideration of individual suitability.
          </p>

          <Link
            href="#contact"
            className="how-to-use-link"
          >
            <span>NEED MORE INFORMATION?</span>
            <ArrowUpRight size={17} strokeWidth={1.5} />
          </Link>
        </div>

        <div className="how-to-use-content">
          <div className="how-to-use-list-heading">
            <span>USAGE INSTRUCTIONS</span>
            <span>05 STEPS</span>
          </div>

          <div className="how-to-use-list">
            {instructions.map((instruction) => (
              <article
                className="how-to-use-item"
                key={instruction.number}
              >
                <span className="how-to-use-number">
                  {instruction.number}
                </span>

                <div className="how-to-use-item-content">
                  <h3>{instruction.title}</h3>
                  <p>{instruction.description}</p>
                </div>

                <span className="how-to-use-item-mark">↗</span>
              </article>
            ))}
          </div>

          <div className="how-to-use-warning">
            <div className="how-to-use-warning-icon">!</div>

            <div className="how-to-use-warning-content">
              <span>IMPORTANT INFORMATION</span>

              <p>
                Nasya may not be suitable for everyone. Its use should
                be based on professional guidance and the approved
                product instructions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
