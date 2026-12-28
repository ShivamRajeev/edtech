import { useState } from "react";
import { whyChooseUs } from "../data/siteData";
import InteractiveCard from "../shared/InteractiveCard";
import CertificateModal from "./CertificateModal";

export default function WhyChooseUsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isCertificateModalOpen, setIsCertificateModalOpen] = useState(false);

  return (
    <section id="why-us" className="section why-us-section">
      <div className="container">
        <div className="section-head reveal">
          <p className="eyebrow">Why Choose Us</p>
          <h2>Built for Career Outcomes, Not Just Course Completion</h2>
        </div>

        <div className="why-grid">
          {whyChooseUs.map((item, index) => (
            <InteractiveCard
              key={item.title}
              className="why-card reveal"
              isActive={activeIndex === index}
              onActive={() => setActiveIndex(index)}
            >
              <div className="icon">{String(index + 1).padStart(2, "0")}</div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </InteractiveCard>
          ))}
        </div>

        <section className="why-testimonials" aria-labelledby="why-testimonials-title">
          <div className="section-head reveal">
            <p className="eyebrow">Student Testimonials</p>
            <h2 id="why-testimonials-title">Real Stories. Real Career Progress.</h2>
          </div>
          <div className="why-testimonial-grid">
            <figure className="why-testimonial-card reveal">
              <h3>Placement Success</h3>
              <img
                src="/placement/placementSuccess.jpeg"
                alt="Career Dekho celebrates Sumit's successful placement"
                loading="lazy"
              />
            </figure>
            <div className="why-testimonial-card why-video-card reveal">
              <h3>Student Video Testimonial</h3>
              <a
                className="why-testimonial-video"
                href="https://www.youtube.com/shorts/8NE0RGXDqYA"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Watch the student testimonial on YouTube (opens in a new tab)"
              >
                <img
                  className="why-video-thumbnail"
                  src="https://img.youtube.com/vi/8NE0RGXDqYA/hqdefault.jpg"
                  alt="Preview of the student testimonial video"
                  loading="lazy"
                />
                <span className="why-video-overlay" aria-hidden="true">
                  <span className="why-video-play" />
                  <span>Watch on YouTube</span>
                </span>
              </a>
            </div>
          </div>
        </section>

        <div className="certificate-credential reveal">
          <button
            type="button"
            onClick={() => setIsCertificateModalOpen(true)}
            className="credential-image-button"
            aria-label="View DPIIT Certificate"
          >
            <img
              src="/images/IMG-20260821-WA0027.jpg"
              alt="DPIIT Certificate of Recognition"
              className="credential-image"
            />
          </button>
        </div>
      </div>
      <CertificateModal isOpen={isCertificateModalOpen} onClose={() => setIsCertificateModalOpen(false)} />
    </section>
  );
}
