const eventPhotos = [
  { src: "/gallary/Event1.jpeg", alt: "Career Dekho community career guidance event" },
  { src: "/gallary/Event2.jpeg", alt: "Students and community members at a career awareness event" },
  { src: "/gallary/Event3.jpeg", alt: "Career Dekho team members at a community event" },
  { src: "/gallary/Event4.jpeg", alt: "Career guidance event and community gathering" },
  { src: "/gallary/Event5.jpeg", alt: "Career Dekho team meeting with community members" },
];

export default function FinalCTASection() {
  return (
    <section className="section final-cta-section">
      <div className="container">
        <div className="event-gallery">
          <div className="section-head reveal">
            <p className="eyebrow">Our Community</p>
            <h2>Moments from Our Events</h2>
          </div>
          <div className="event-gallery-grid">
            {eventPhotos.map((photo) => (
              <img
                key={photo.src}
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
              />
            ))}
          </div>
        </div>
        <div className="final-cta reveal">
          <h2>Ready to start your career journey?</h2>
          <p>Take your next step with industry-focused training and dedicated placement support.</p>
        </div>
      </div>
    </section>
  );
}
