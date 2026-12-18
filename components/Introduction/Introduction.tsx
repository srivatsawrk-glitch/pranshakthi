
import "./Introduction.css";

export default function Introduction() {
  return (
    <section
      className="introduction-section"
    //   id="about-pranashakti"
    >
      {/* Vertical Side Label */}
      <div className="introduction-side-label">
        NO. 01 — THE TRADITION OF NASYA
      </div>

      <div className="introduction-container">

        {/* Left Column */}
        <div className="introduction-heading">
          <div className="introduction-eyebrow">
            <span className="introduction-eyebrow-square" />
            <span>INTRODUCING PRANASHAKTI</span>
          </div>

          <h2>
            REDISCOVER THE
            <br />
            TRADITIONAL
            <br />
            WISDOM OF NASYA
          </h2>
        </div>

        {/* Right Column */}
        <div className="introduction-content">

          <p className="introduction-lead">
            Ayurveda offers a holistic approach to wellness
            through time-tested practices and formulations.
          </p>

          <p>
            Nasya is one of the traditional Panchakarma
            therapies described in Ayurveda, involving the
            administration of suitable preparations through
            the nasal passages.
          </p>

          {/* Highlight */}
          <div className="introduction-highlight">
            <p>
              A thoughtful blend of traditional Ayurvedic
              knowledge and Gau Prasad&apos;s commitment to quality.
            </p>
          </div>

          <p>
            Gau Prasad Pranashakti Ghrita Nasya brings this
            traditional Ayurvedic concept into a thoughtfully
            developed product, with an emphasis on quality,
            authenticity and responsible use.
          </p>

        </div>

      </div>
    </section>
  );
}
