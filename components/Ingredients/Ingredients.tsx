
import "./Ingredients.css";

const ingredients = [
  {
    number: "01",
    name: "A2 GHRITA",
    botanical: "Desi cow ghee",
    description:
      "The carrier. Cultured, slow bilona-churned ghrita from free-grazing Gir cows binds the herbs and delivers them where they are needed.",
  },
  {
    number: "02",
    name: "BRAHMI",
    botanical: "Bacopa monnieri",
    description:
      "The classical medhya herb — clarity of mind and a quiet steadiness of the senses.",
  },
  {
    number: "03",
    name: "JATAMANSI",
    botanical: "Nardostachys jatamansi",
    description:
      "A grounding Himalayan root, prized in the texts for rest and settled nerves.",
  },
  {
    number: "04",
    name: "YASHTIMADHU",
    botanical: "Glycyrrhiza glabra",
    description:
      "Soothing liquorice that comforts and moistens the delicate nasal passages.",
  },
  {
    number: "05",
    name: "SHATAVARI",
    botanical: "Asparagus racemosus",
    description:
      "A cooling, nourishing rasayana for the tissues of the head and senses.",
  },
  {
    number: "06",
    name: "TULSI",
    botanical: "Ocimum sanctum",
    description:
      "Sacred basil — warming, opening, and clearing by nature.",
  },
];

export default function Ingredients() {
  return (
    <section className="ingredients-section" id="ingredients">
      <div className="ingredients-side-label">
        NO. 04 — INGREDIENTS & FORMULATION
      </div>

      <div className="ingredients-container">
        <div className="ingredients-heading">
          <div className="ingredients-eyebrow">
            <span className="ingredients-eyebrow-square" />
            <span>INGREDIENTS & FORMULATION</span>
          </div>

          <h2>
            THOUGHTFULLY
            <br />
            FORMULATED.
            <br />
            <span>ROOTED IN AYURVEDA.</span>
          </h2>

          <p className="ingredients-intro">
            Every ingredient in an Ayurvedic formulation has a specific
            role. At Gau Prasad, we believe in transparency about the
            ingredients used in our products.
          </p>
        </div>

        <div className="ingredients-list">
          {ingredients.map((ingredient) => (
            <article
              className="ingredient-row"
              key={ingredient.number}
            >
              <span className="ingredient-number">
                {ingredient.number}
              </span>

              <h3 className="ingredient-name">
                {ingredient.name}
              </h3>

              <p className="ingredient-botanical">
                {ingredient.botanical}
              </p>

              <p className="ingredient-description">
                {ingredient.description}
              </p>
            </article>
          ))}
        </div>

        <div className="ingredients-footer">
          <span className="ingredients-footer-line" />
          <p>
            PRANASHAKTI GHRITA NASYA
            <span> / </span>
            THE WISDOM OF AYURVEDA, ROOTED IN TRADITION.
          </p>
        </div>
      </div>
    </section>
  );
}
