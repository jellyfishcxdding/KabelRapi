import { Link } from 'react-router-dom'
import TransformationCarousel from '../components/TransformationCarousel.jsx'
import useScrollReveal from '../hooks/useScrollReveal.js'

const problems = [
  ['01 / THERMAL & FIRE RISK', '▲', 'Coiled Bricks Trap Heat', 'Bundled laptop adapters on dusty floors run significantly hotter. Ventilated under-desk steel trays keep power hardware cool and surge-safe.'],
  ['02 / VISUAL CLUTTER', '◉', 'Dangling Loops Drain Focus', 'Exposed black loops in your peripheral vision add subtle cognitive friction. Concealed routing gives your workspace architectural calm.'],
  ['03 / ZERO MODULARITY', '▦', 'Swapping Gear Should Not Hurt', 'No permanent zip-ties or glue. Reusable Velcro ties and labeled ports let you undock your laptop or upgrade monitors in seconds.'],
]

const testimonials = [
  ['My dual-monitor standing desk used to snag on floor wires every time I raised it. KabelRapi mounted a steel tray and labeled all 16 cords in 90 minutes.', 'Raka Pratama', 'Software Engineer, Jakarta Selatan'],
  ['Zero wall drilling and my Thunderbolt dock brick is finally off the rug. Unplugging my MacBook for client sprints now takes five seconds.', 'Nadia Kusuma', 'UI/UX Designer, BSD'],
  ['Between key lights, an audio interface, and camera dummy batteries, my studio desk was a fire hazard. They separated audio and AC runs cleanly.', 'Dimas Wijaya', 'Content Creator, Kebon Jeruk'],
]

export default function HomePage() {
  const problemRef = useScrollReveal()
  const transformationRef = useScrollReveal()
  const testimonialRef = useScrollReveal()

  return (
    <main>
      <section className="hero-section" id="home">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">// WORKSPACE &amp; CABLE ENGINEERING</p>
            <h1>Stop living with<br />cable spaghetti<br />under your desk.</h1>
            <p className="hero-description">Tangled chargers and dusty floor extensions trap heat, risk surge hazards, and drain your focus. Our Jakarta technicians transform chaotic setups into modular, fire-safe workstations in 90 minutes.</p>
            <div className="hero-actions">
              <Link className="button button-primary" to="/booking"><span className="calendar-icon" aria-hidden="true" />Schedule On-Site Audit</Link>
              <Link className="button button-secondary" to="/transformations">View Transformations <span>→</span></Link>
            </div>
            <div className="stats">
              <div><strong>340+</strong><span>Desks Untangled</span></div>
              <div><strong className="orange">4.9★</strong><span>Google Rating</span></div>
              <div><strong>90 Min</strong><span>Avg. Install</span></div>
            </div>
          </div>
          <div className="hero-image">
            <img src="https://www.figma.com/api/mcp/asset/5d484270-4915-45b2-a7aa-cb5056a91c53/3a86c.png" alt="Clean, organized dual-monitor workspace" />
            <span className="image-status"><i />14 Cables Hidden • Zero Floor Wires</span>
          </div>
        </div>
      </section>

      <section className="section reveal-section" ref={problemRef}>
        <div className="container">
          <div className="section-heading narrow">
            <p className="eyebrow">// THE OVERLOOKED PROBLEM</p>
            <h2>Why messy wiring matters<br />for your hardware and focus</h2>
          </div>
          <div className="problem-grid">
            {problems.map(([number, icon, title, text]) => (
              <article className="problem-card" key={number}>
                <div className="card-top"><p className="eyebrow">{number}</p><span className="problem-icon" aria-hidden="true">{icon}</span></div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section reveal-section" ref={transformationRef}>
        <div className="container">
          <div className="section-heading-row">
            <div className="section-heading">
              <p className="eyebrow">// FIELD TRANSFORMATIONS</p>
              <h2>Recent Before &amp; After Audits</h2>
            </div>
          </div>
          <TransformationCarousel />
        </div>
      </section>

      <section className="section reveal-section" ref={testimonialRef}>
        <div className="container">
          <div className="section-heading testimonials-heading">
            <p className="eyebrow">// CLIENT TESTIMONIALS</p>
            <h2>Verified 5-star desk audits</h2>
          </div>
          <div className="testimonial-grid">
            {testimonials.map(([quote, name, role]) => (
              <article className="testimonial-card" key={name}>
                <div className="stars" aria-label="5 out of 5 stars">★★★★★</div>
                <p className="quote">“{quote}”</p>
                <div className="testimonial-person"><strong>{name}</strong><span>{role}</span></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section cta-section">
        <div className="container">
          <div className="cta-card">
            <div>
              <p className="eyebrow">// READY FOR ZERO FLOOR WIRES?</p>
              <h2>Ready to reclaim your<br />desk in 90 minutes?</h2>
              <p>Pick a package and book an on-site technician anywhere in Jakarta or Tangerang.</p>
            </div>
            <div className="cta-actions">
              <Link className="button button-primary" to="/booking">Book Desk Audit</Link>
              <Link className="button button-secondary" to="/services">Compare Packages</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
