
"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import "./FAQ.css";

const faqs = [
  {
    question: "What is Pranashakti Ghrita Nasya?",
    answer:
      "Pranashakti Ghrita Nasya is an Ayurvedic Ghrita-based preparation from Gau Prasad, inspired by the traditional Ayurvedic practice of Nasya.",
  },
  {
    question: "What is Nasya in Ayurveda?",
    answer:
      "Nasya is a traditional Ayurvedic procedure involving the administration of suitable preparations through the nasal passages.",
  },
  {
    question: "How should Pranashakti Ghrita Nasya be used?",
    answer:
      "Use the product according to the approved label instructions and the guidance of a qualified Ayurvedic practitioner.",
  },
  {
    question: "Can everyone use Pranashakti Ghrita Nasya?",
    answer:
      "Not necessarily. Suitability depends on individual health conditions, age and other factors. Professional consultation is recommended before use.",
  },
  {
    question: "How frequently should it be used?",
    answer:
      "The frequency of use should be determined according to the approved product directions and professional advice.",
  },
  {
    question: "Where can I purchase Pranashakti Ghrita Nasya?",
    answer:
      "You can purchase it through Gau Prasad's official website or contact our customer-care team.",
    link: {
      label: "VISIT GAU PRASAD STORE",
      href: "https://gauprasadstore.in",
    },
  },
  {
    question: "Who manufactures Pranashakti Ghrita Nasya?",
    answer:
      "It is manufactured by Gau Prasad Panchagavya Products Private Limited, Karnataka, India.",
  },
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setActiveIndex((current) => (current === index ? null : index));
  };

  return (
    <section className="faq-section" id="faq">
      <div className="faq-side-label">
        NO. 08 — FREQUENTLY ASKED QUESTIONS
      </div>

      <div className="faq-container">
        {/* LEFT HEADING */}

        <div className="faq-heading">
          <div className="faq-eyebrow">
            <span className="faq-eyebrow-square" />
            <span>FREQUENTLY ASKED QUESTIONS</span>
          </div>

          <h2>
            GOOD
            <br />
            QUESTIONS.
            <br />
            <span>HONEST</span>
            <br />
            ANSWERS.
          </h2>

          <p className="faq-intro">
            Everything you need to know about Gau Prasad
            Pranashakti Ghrita Nasya.
          </p>

          <div className="faq-heading-footer">
            <span className="faq-heading-line" />
            <span>HAVE A QUESTION? WE ARE HERE TO HELP.</span>
          </div>
        </div>

        {/* RIGHT ACCORDION */}

        <div className="faq-content">
          <div className="faq-list-header">
            <span>YOUR QUESTIONS, ANSWERED</span>
            <span>07 QUESTIONS</span>
          </div>

          <div className="faq-list">
            {faqs.map((faq, index) => {
              const isOpen = activeIndex === index;
              const panelId = `faq-answer-${index}`;

              return (
                <article
                  className={`faq-item ${isOpen ? "active" : ""}`}
                  key={faq.question}
                >
                  <button
                    type="button"
                    className="faq-question"
                    onClick={() => toggleFAQ(index)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                  >
                    <span className="faq-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="faq-question-text">
                      {faq.question}
                    </span>

                    <span
                      className="faq-toggle"
                      aria-hidden="true"
                    >
                      <span />
                      <span />
                    </span>
                  </button>

                  <div
                    className="faq-answer"
                    id={panelId}
                    aria-hidden={!isOpen}
                  >
                    <div className="faq-answer-inner">
                      <p>{faq.answer}</p>

                      {faq.link && (
                        <a
                          href={faq.link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="faq-answer-link"
                          tabIndex={isOpen ? 0 : -1}
                        >
                          <span>{faq.link.label}</span>
                          <ArrowUpRight
                            size={16}
                            strokeWidth={1.5}
                          />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* CONTACT PROMPT */}

          <div className="faq-contact">
            <div className="faq-contact-content">
              <span>STILL HAVE QUESTIONS?</span>
              <p>
                Our team will be happy to assist you.
              </p>
            </div>

            <a href="#contact" className="faq-contact-link">
              <span>CONTACT OUR TEAM</span>
              <ArrowUpRight size={17} strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
