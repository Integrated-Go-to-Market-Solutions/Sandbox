export default function HomePage() {
  return (
    <main className="page-shell">
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">Nature-centered yoga for private and group gatherings</span>
          <h1>Light, grounded movement for your next private lesson or outdoor retreat.</h1>
          <p>
            Offering one-on-one sessions, small groups, weekend wellness escapes, beach yoga, and celebration classes for bachelorette and bachelor
            gatherings.
          </p>
          <div className="hero-actions">
            <a href="#contact" className="button primary">Book your free consultation</a>
            <a href="#offerings" className="button secondary">See offerings</a>
          </div>
        </div>
      </section>

      <section id="offerings" className="section cards-section">
        <p className="section-label">Offerings</p>
        <h2>Custom classes designed for your rhythm, group size, and location.</h2>
        <div className="cards-grid">
          <article className="card">
            <h3>Private Lessons</h3>
            <p>Personalized yoga sessions tailored to your body, breath, and intention.</p>
          </article>
          <article className="card">
            <h3>Group Gatherings</h3>
            <p>Joyful movement for friends, families, and small teams outside of the studio.</p>
          </article>
          <article className="card">
            <h3>Beach & Outdoor Yoga</h3>
            <p>Gentle flows that connect you to fresh air, sunlight, and ocean or park surroundings.</p>
          </article>
          <article className="card">
            <h3>Weekend Retreats</h3>
            <p>Weekend getaways focused on restorative movement, breath, and community.</p>
          </article>
        </div>
      </section>

      <section className="section about-section">
        <div>
          <p className="section-label">About</p>
          <h2>A warm, open approach to teaching yoga wherever you gather.</h2>
          <p>
            I specialize in creating calm, uplifting experiences for individuals and groups. Whether you want private support, a celebration class,
            or a weekend in nature, I bring a bright and inviting practice that feels accessible and grounding.
          </p>
        </div>
        <div className="about-highlights">
          <div>
            <strong>Private sessions</strong>
            <p>One-on-one lessons for mindful alignment, breathing, and a practice built around your goals.</p>
          </div>
          <div>
            <strong>Events & celebrations</strong>
            <p>Bachelorette, bachelor, birthday, and wellness-focused group classes designed for joyful connection.</p>
          </div>
          <div>
            <strong>Outdoor spaces</strong>
            <p>Beach, park, backyard, or retreat spaces are welcome — wherever the environment feels light and open.</p>
          </div>
        </div>
      </section>

      <section className="section testimonial-section">
        <div className="testimonial-card">
          <p className="quote">“The outdoor yoga session felt so grounding and uplifting — exactly what our group needed.”</p>
          <p className="credit">— Sarah, private lesson client</p>
        </div>
      </section>

      <section id="contact" className="section contact-section">
        <div>
          <p className="section-label">Start something calming</p>
          <h2>Let’s plan your next class or retreat.</h2>
          <p>
            Open to teaching private lessons, group events, beach yoga, weekend getaways, and special celebrations. Reach out to discuss your ideal schedule,
            location, and class format.
          </p>
          <a href="mailto:hello@lunayoga.example" className="button primary">Email to connect</a>
        </div>
      </section>
    </main>
  );
}
