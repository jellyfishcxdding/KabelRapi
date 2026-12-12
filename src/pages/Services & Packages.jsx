import { Link } from 'react-router-dom'

const packages = [
  { name: 'Kost & Student Desk', price: 'Rp 149.000', features: ['One student desk', 'Basic cable holder', 'Power-strip reset', 'Cable label set'], link: 'Choose Basic' },
  { name: 'WFH Desk + Monitor Pro', price: 'Rp 299.000', features: ['Dual monitor mount', 'Under-desk cable tray', 'Desk set and cleanup', 'Heat + safety audit'], featured: true, link: 'Choose Pro' },
  { name: 'Studio & Small Office', price: 'Rp 750.000+', features: ['Studio-grade cable setup', 'Rack/desk reset', 'Create zone, meeting zone', 'Separate AC/signal runs'], link: 'Choose Studio' },
]

const components = [
  ['▣', 'Fire-safe cable trays', 'FMT-rated steel trays keep power bricks ventilated and off floor rugs.'],
  ['⌁', 'Soft braided cable sleeves', 'Clean multi-cable runs for standing desks and monitor arms.'],
  ['▦', 'Modular cable labels', 'Labeled ports make dock, AC, monitor and audio swaps fast.'],
  ['▢', 'Standing-desk tracks', 'Slack-safe routing for desk movement and ergonomic office layouts.'],
]

const comparison = [
  ['Desk zone', '1 desk zone', '1–2 desks', 'Up to 6 desks'],
  ['Under-desk cable tray', 'Optional add-on', 'Included', 'Included'],
  ['Heat and safety audit', 'Basic visual', 'Full visual', 'Full commercial'],
  ['Swap protection', 'Cable labels', 'Labels + sleeves', 'Label kit + trunking'],
  ['Warranty', '7 days', '30 days', '90 days'],
]

export default function ServicesPackages() {
  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">SERVICES &amp; PRICING</p>
          <h1>Transparent packages for dorms,<br />home offices, and studios</h1>
          <p>Fixed, transparent packages for common work zones. No long-term contracts.</p>
        </div>
      </section>
      <section className="section package-section">
        <div className="container package-grid">
          {packages.map((item) => (
            <article className={`package-card${item.featured ? ' featured' : ''}`} key={item.name}>
              {item.featured && <span className="popular-label">MOST POPULAR</span>}
              <p className="eyebrow">{item.name}</p>
              <div className="package-price">{item.price}</div>
              <ul>{item.features.map((feature) => <li key={feature}><span>✓</span>{feature}</li>)}</ul>
              <Link className="button button-primary" to="/booking" state={{ packageName: item.name }}>{item.link}</Link>
            </article>
          ))}
        </div>
      </section>
      <section className="section built-section">
        <div className="container">
          <div className="section-heading"><p className="eyebrow">// COMPONENT QUALITY</p><h2>Built with commercial-grade components</h2></div>
          <div className="component-grid">
            {components.map(([icon, title, text]) => (
              <article key={title}><span className="component-icon">{icon}</span><h3>{title}</h3><p>{text}</p></article>
            ))}
          </div>
        </div>
      </section>
      <section className="section comparison-section">
        <div className="container">
          <div className="section-heading"><p className="eyebrow">// PLAN COMPARISON</p><h2>Feature comparison</h2></div>
          <div className="comparison-table">
            <div className="comparison-row comparison-head"><span>SPECIFICATION</span><span>KOST &amp; STUDENT</span><span>WFH PRO</span><span>STUDIO / SMALL OFFICE</span></div>
            {comparison.map((row) => (
              <div className="comparison-row" key={row[0]}>
                {row.map((cell) => <span key={cell}>{cell}</span>)}
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section faq-section">
        <div className="container faq-inner">
          <p className="eyebrow">FAQ</p>
          <h2>Common installation questions</h2>
          {[
            ['Do you drill holes into walls or desks?', 'We use clamps and reversible mounting hardware wherever possible.'],
            ['Would it impact my monitor or desk?', 'We route around movement zones and test every standing-desk range.'],
            ['Are cables safe for toddlers or pets?', 'Yes. We keep loose loops covered and keep power gear ventilated.'],
          ].map(([question, answer]) => (
            <details key={question}><summary>{question}</summary><p>{answer}</p></details>
          ))}
        </div>
      </section>
    </main>
  )
}
