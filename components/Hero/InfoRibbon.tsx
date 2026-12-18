
import "./InfoRibbon.css";

const ribbonItems = [
  {
    label: "FORMULATION",
    description: "Ghrita-based Ayurvedic preparation",
  },
  {
    label: "TRADITION",
    description: "Inspired by classical Nasya practices",
  },
  {
    label: "QUALITY",
    description: "Developed with a focus on formulation quality",
  },
];

export default function InfoRibbon() {
  return (
    <section className="info-ribbon">
      <div className="info-ribbon-inner">
        {ribbonItems.map((item) => (
          <div className="ribbon-item" key={item.label}>
            <span className="ribbon-label">{item.label}</span>
            <p className="ribbon-description">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
