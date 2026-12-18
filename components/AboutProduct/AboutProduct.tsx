
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import "./AboutProduct.css";

export default function AboutProduct() {
  return (
    <section className="about-product-section" id="about-pranashakti">
      <div className="about-product-side-label">
        NO. 04 — THE FORMULATION
      </div>

      <div className="about-product-container">
        <div className="about-product-visual">
          <div className="about-product-image-wrap">
            <div className="about-product-image-frame">
              <Image
                src="/images/pranashakti-product.png"
                alt="Gau Prasad Pranashakti Ghrita Nasya"
                fill
                priority={false}
                sizes="(max-width: 900px) 90vw, 45vw"
                className="about-product-image"
              />
            </div>

            <span className="about-product-image-caption">
              GAU PRASAD / PRANASHAKTI
            </span>
          </div>

          <div className="about-product-visual-number">01</div>
        </div>

        <div className="about-product-content">
          <div className="about-product-eyebrow">
            <span className="about-product-eyebrow-square" />
            <span>ABOUT THE PRODUCT</span>
          </div>

          <h2>
            THE ANCIENT
            <br />
            PRACTICE OF
            <br />
            <span>NASYA.</span>
          </h2>

          <div className="about-product-copy">
            <p className="about-product-lead">
              An Ayurvedic Ghrita preparation inspired by traditional
              Nasya practices.
            </p>

            <p>
              Rooted in the traditional knowledge of Ayurveda, Pranashakti
              Ghrita Nasya brings attention to the ancient practice of Nasya
              and the traditional importance of Ghrita.
            </p>

            <div className="about-product-highlight">
              <span className="about-product-highlight-label">
                THE GAU PRASAD APPROACH
              </span>
              <p>
                The Wisdom of Ayurveda, Rooted in Tradition.
              </p>
            </div>

            <p className="about-product-note">
              Explore the traditional context behind Nasya and the role
              of Ghrita in this Ayurvedic preparation.
            </p>
          </div>

          <Link
            href="#understanding-nasya"
            className="about-product-link"
          >
            <span>UNDERSTAND THE TRADITION OF NASYA</span>
            <ArrowUpRight size={17} strokeWidth={1.5} />
          </Link>
        </div>
      </div>
    </section>
  );
}
