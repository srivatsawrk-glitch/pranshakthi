
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero-section" id="home">

      {/* Background Grid */}
      <div className="hero-grid" />

      {/* Vertical Side Label */}
      <div className="hero-side-label">
        THE WISDOM OF AYURVEDA · ROOTED IN TRADITION
      </div>

      <div className="hero-container">

        {/* Left Content */}
        <div className="hero-content">

          <div className="hero-eyebrow">
            <span className="hero-eyebrow-square" />
            <span>GAU PRASAD · AYURVEDIC FORMULATION</span>
          </div>

          <div className="hero-heading">
            <h1>PRANASHAKTI</h1>
            <h2>GHRITA NASYA</h2>
          </div>

          <div className="hero-description">
            <p>
              Experience the traditional wisdom of Ayurveda with
              Gau Prasad Pranashakti Ghrita Nasya, an Ayurvedic
              Ghrita preparation inspired by the classical
              practice of Nasya.
            </p>

            <p>
              A thoughtful blend of traditional Ayurvedic
              knowledge and Gau Prasad&apos;s commitment to quality.
            </p>
          </div>

          <div className="hero-actions">
            <Link
              href="#about-pranashakti"
              className="hero-button hero-button-primary"
            >
              EXPLORE PRODUCT
              <ArrowDown size={16} strokeWidth={1.7} />
            </Link>

            <Link
              href="https://gauprasadstore.in/product/pranashakti-ghrita-nasya/"
              target="_blank"
              className="hero-button hero-button-secondary"
            >
              BUY NOW
              <ArrowUpRight size={16} strokeWidth={1.7} />
            </Link>
          </div>

        </div>

        {/* Right Product Image */}
        <div className="hero-visual">

          <div className="hero-image-frame">

            <span className="hero-frame-corner" />

            <div className="hero-image-inner">
              <Image
                src="/images/pranashakti-product.png"
                alt="Gau Prasad Pranashakti Ghrita Nasya"
                fill
                priority
                sizes="(max-width: 900px) 100vw, 48vw"
                className="hero-product-image"
              />
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}
