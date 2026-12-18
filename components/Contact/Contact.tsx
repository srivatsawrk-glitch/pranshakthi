
import {
  ArrowUpRight,
  Mail,
  Phone,
  MapPin,
  Globe,
  ShoppingBag,
} from "lucide-react";

import "./Contact.css";

const contactDetails = [
  {
    icon: Mail,
    label: "EMAIL",
    value: "sales@gauprasad.in",
    href: "mailto:sales@gauprasad.in",
  },
  {
    icon: Phone,
    label: "CUSTOMER CARE",
    value: "+91 98454 73528",
    href: "tel:+919845473528",
  },
];

const offices = [
  {
    number: "01",
    label: "REGISTERED OFFICE",
    name: "Bengaluru",
    address:
      "#349, Mukhyaprana, 3rd Block, Banashankari 6th Stage, Chikkegaudana Palya, Bengaluru – 560 109, Karnataka, India.",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=%23349%2C+Mukhyaprana%2C+3rd+Block%2C+Banashankari+6th+Stage%2C+Chikkegaudana+Palya%2C+Bengaluru+560109%2C+Karnataka%2C+India",
  },
  {
    number: "02",
    label: "MANUFACTURING UNIT",
    name: "Hubballi",
    address:
      "B-38, KSSIDC, Gamanagatti Industrial Estate, Gamanagatti, Hubballi – 580 025, Karnataka, India.",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=B-38%2C+KSSIDC%2C+Gamanagatti+Industrial+Estate%2C+Hubballi+580025%2C+Karnataka%2C+India",
  },
];

export default function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-side-label">
        NO. 09 — GET IN TOUCH
      </div>

      <div className="contact-container">
        {/* SECTION HEADING */}

        <div className="contact-heading">
          <div className="contact-eyebrow">
            <span className="contact-eyebrow-square" />
            <span>CONTACT GAU PRASAD</span>
          </div>

          <h2>
            WE WOULD
            <br />
            LOVE TO
            <br />
            <span>HEAR FROM YOU.</span>
          </h2>

          <p>
            Have questions about Pranashakti Ghrita Nasya or
            any other Gau Prasad products? Our team will be
            happy to assist you.
          </p>
        </div>

        {/* CONTACT DETAILS */}

        <div className="contact-details">
          <div className="contact-details-header">
            <span>LET'S CONNECT</span>
            <span>DIRECT CONTACT</span>
          </div>

          {contactDetails.map((detail) => {
            const Icon = detail.icon;

            return (
              <a
                href={detail.href}
                className="contact-detail-item"
                key={detail.label}
              >
                <span className="contact-detail-icon">
                  <Icon size={19} strokeWidth={1.5} />
                </span>

                <span className="contact-detail-copy">
                  <span>{detail.label}</span>
                  <strong>{detail.value}</strong>
                </span>

                <ArrowUpRight
                  className="contact-detail-arrow"
                  size={19}
                  strokeWidth={1.5}
                />
              </a>
            );
          })}

          {/* OFFICE LOCATIONS */}

          <div className="contact-office-heading">
            <span>OUR LOCATIONS</span>
            <span>01 — 02</span>
          </div>

          <div className="contact-offices">
            {offices.map((office) => (
              <article
                className="contact-office-card"
                key={office.number}
              >
                <div className="contact-office-top">
                  <span>{office.label}</span>
                  <span>{office.number}</span>
                </div>

                <h3>{office.name}</h3>

                <p>{office.address}</p>

                <a
                  href={office.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-map-link"
                >
                  <MapPin size={15} strokeWidth={1.5} />
                  <span>VIEW LOCATION</span>
                  <ArrowUpRight size={15} />
                </a>
              </article>
            ))}
          </div>

          {/* ONLINE LINKS */}

          <div className="contact-online">
            <a
              href="https://gauprasad.in"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-online-link"
            >
              <Globe size={17} strokeWidth={1.5} />
              <span>OFFICIAL WEBSITE</span>
              <ArrowUpRight size={16} />
            </a>

            <a
              href="https://gauprasadstore.in"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-online-link"
            >
              <ShoppingBag size={17} strokeWidth={1.5} />
              <span>ONLINE STORE</span>
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>

        {/* BOTTOM SIGNATURE */}

        <div className="contact-footer">
          <span className="contact-footer-line" />
          <p>
            GAU PRASAD PANCHAGAVYA PRODUCTS PRIVATE LIMITED
          </p>
        </div>
      </div>
    </section>
  );
}
