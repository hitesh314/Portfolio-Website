import { ScrollSmoother } from "gsap/ScrollSmoother";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { smoother } from "./Navbar";
import "./styles/TechStack.css";

const educationFull = [
  {
    title: "PGDM",
    place: "Institute of Marketing and Management",
    dates: "08/2023 – 05/2025",
  },
  {
    title: "Bachelor of Commerce",
    place: "School of Open Learning, Delhi University",
    dates: "08/2019 – 07/2022",
  },
  {
    title: "CA-CPT",
    place: "Institute of Chartered Accountants of India",
    dates: "04/2017 – 06/2017",
  },
  {
    title: "Senior Secondary Education",
    place: "Haryana Board of School Education",
    dates: "04/2016 – 03/2017",
  },
  {
    title: "Secondary Education",
    place: "Haryana Board of School Education",
    dates: "04/2014 – 03/2015",
  },
];

const skillTags = [
  "Event coordination & management",
  "Leadership & project management",
  "Canva",
  "MS Office (Excel, PowerPoint, Word, Office 365)",
  "Digital marketing",
  "Analysis",
];

const certificationsFull = [
  "Business Analytics with Excel (Elementary to Advanced)",
  "Fundamentals of Digital Marketing — Google Digital Garage",
  "AI-Powered Performance Ads Certification",
  "Meta Ads Certification",
  "Google Ads Measurement Certification",
  "Google Ads Apps Certification",
  "Google Ads Display Certification",
  "Orientation Course — IT & Soft Skills (ICAI)",
  "100 Hours of IT Training — ICAI",
  "Awarded Best Promotion Leader — ICAI Chandigarh",
  "Certificate for Organizing Conclave — IT Club, IMM",
];

type ModalId = "education" | "certifications" | "skills";

const TechStack = () => {
  const [modal, setModal] = useState<ModalId | null>(null);

  useEffect(() => {
    if (!modal) return;
    // ScrollSmoother owns vertical scroll on #smooth-wrapper; toggling body overflow
    // fights initialFX (overflowY) and breaks scroll after close. Pause + refresh instead.
    smoother?.paused(true);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModal(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      smoother?.paused(false);
      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
        ScrollSmoother.refresh(true);
      });
    };
  }, [modal]);

  return (
    <div className="techstack techstack-static" id="skills">
      <h2>
        Education, skills <span className="techstack-amp">&amp;</span> certifications
      </h2>
      <div className="techstack-grid section-container">
        <div className="techstack-cards">
          <button
            type="button"
            className="techstack-card"
            onClick={() => setModal("education")}
          >
            <h3>Education</h3>
            <p className="techstack-card-teaser">
              PGDM · B.Com · CA-CPT &amp; school qualifications — full timeline and
              dates in the overlay.
            </p>
            <span className="techstack-card-cta">View details</span>
          </button>
          <button
            type="button"
            className="techstack-card"
            onClick={() => setModal("certifications")}
          >
            <h3>Certifications</h3>
            <p className="techstack-card-teaser">
              Google &amp; Meta ads, analytics, ICAI &amp; IMM — full list in the
              overlay.
            </p>
            <span className="techstack-card-cta">View details</span>
          </button>
          <button
            type="button"
            className="techstack-card"
            onClick={() => setModal("skills")}
          >
            <h3>Core skills</h3>
            <p className="techstack-card-teaser">
              Marketing, tools &amp; analysis — all skill tags in the overlay.
            </p>
            <span className="techstack-card-cta">View details</span>
          </button>
        </div>
        <section className="techstack-block techstack-block-full techstack-leadership">
          <h3>Leadership &amp; interests</h3>
          <ul className="techstack-list techstack-list--leadership">
            <li className="techstack-lead-item">
              <span className="techstack-lead-title">
                Coordination Member — WASME (World SME Day)
              </span>
              <p className="techstack-lead-desc">
                Promoted regional SME growth and supported educational activities.
              </p>
            </li>
            <li className="techstack-lead-item">
              <span className="techstack-lead-title">
                NGO Member — Odisha Development Management Program
              </span>
              <p className="techstack-lead-desc">
                Participated in local welfare initiatives for community development.
              </p>
            </li>
            <li className="techstack-lead-item">
              <span className="techstack-lead-title">Placement Cell Member — IMM</span>
              <p className="techstack-lead-desc">
                Assisted in organizing placement activities and supporting fellow
                students.
              </p>
            </li>
          </ul>
        </section>
      </div>

      {modal &&
        createPortal(
          <div
            className="techstack-overlay"
            role="presentation"
            onClick={() => setModal(null)}
          >
            <div
              className="techstack-overlay-panel"
              role="dialog"
              aria-modal="true"
              aria-labelledby="techstack-overlay-title"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="techstack-overlay-close"
                onClick={() => setModal(null)}
                aria-label="Close"
              >
                ×
              </button>
              {modal === "education" && (
                <>
                  <h4
                    id="techstack-overlay-title"
                    className="techstack-overlay-title"
                  >
                    Education
                  </h4>
                  <ul className="techstack-list techstack-overlay-body techstack-list--education">
                    {educationFull.map((row, index) => (
                      <li key={row.title + row.dates} className="techstack-edu-item">
                        <span className="techstack-edu-index" aria-hidden="true">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <div className="techstack-edu-content">
                          <div className="techstack-edu-row">
                            <span className="techstack-edu-degree">{row.title}</span>
                            <span className="techstack-edu-dates">{row.dates}</span>
                          </div>
                          <p className="techstack-edu-place">{row.place}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </>
              )}
              {modal === "certifications" && (
                <>
                  <h4
                    id="techstack-overlay-title"
                    className="techstack-overlay-title"
                  >
                    Certifications
                  </h4>
                  <ul className="techstack-list techstack-overlay-body techstack-list--certs">
                    {certificationsFull.map((line) => (
                      <li key={line} className="techstack-cert-item">
                        <span className="techstack-cert-bullet" aria-hidden="true" />
                        <span className="techstack-cert-text">{line}</span>
                      </li>
                    ))}
                  </ul>
                </>
              )}
              {modal === "skills" && (
                <>
                  <h4
                    id="techstack-overlay-title"
                    className="techstack-overlay-title"
                  >
                    Core skills
                  </h4>
                  <div className="techstack-tags techstack-overlay-body techstack-tags--overlay">
                    {skillTags.map((skill) => (
                      <span className="techstack-tag techstack-tag--pill" key={skill}>
                        {skill}
                      </span>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};

export default TechStack;
