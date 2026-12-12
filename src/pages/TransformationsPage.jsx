import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import useScrollReveal from '../hooks/useScrollReveal.js'

export default function TransformationsPage() {
  const revealRef = useScrollReveal()
  const [cases, setCases] = useState([])
  const [activeCategory, setActiveCategory] = useState('All Designs')
  const [activeIndex, setActiveIndex] = useState(0)
  const [loadError, setLoadError] = useState('')

  useEffect(() => {
    let isMounted = true

    async function loadCases() {
      try {
        const response = await fetch('/data/showcase.json')
        if (!response.ok) throw new Error('Could not load transformation case studies.')
        const data = await response.json()
        const showcase = Array.isArray(data) ? data : data.showcase ?? data.transformations
        if (!Array.isArray(showcase)) throw new Error('Showcase data has an invalid format.')
        if (isMounted) {
          setCases(showcase.map((item) => ({
            ...item,
            category: item.category ?? 'Office Pod',
            beforeLabel: item.beforeLabel ?? 'Before cable cleanup',
            afterLabel: item.afterLabel ?? 'After cable cleanup',
          })))
        }
      } catch (error) {
        if (isMounted) setLoadError(error.message)
      }
    }

    loadCases()
    return () => {
      isMounted = false
    }
  }, [])

  const categories = ['All Designs', 'Kost & Student', 'WFH Desk + Monitor', 'Living Room + Desk', 'Under-Desk Rack', 'Office Pod', 'Creative Studio']
  const visibleCases = activeCategory === 'All Designs'
    ? cases
    : cases.filter((item) => item.category === activeCategory)
  const activeCase = visibleCases[activeIndex]

  function changeCategory(category) {
    setActiveCategory(category)
    setActiveIndex(0)
  }

  function changeCase(direction) {
    if (visibleCases.length < 2) return
    setActiveIndex((index) => (index + direction + visibleCases.length) % visibleCases.length)
  }

  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">// FIELD WORK / CASE STUDIES</p>
          <h1>Field Work &amp; Before–After Case Studies</h1>
          <div className="category-pills" aria-label="Filter transformation case studies">
            {categories.map((category) => (
              <button
                className={activeCategory === category ? 'active' : ''}
                type="button"
                key={category}
                aria-pressed={activeCategory === category}
                onClick={() => changeCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>
      <section className="section featured-case">
        <div className="container reveal-section" ref={revealRef}>
          {loadError ? (
            <p className="carousel-error" role="alert">{loadError}</p>
          ) : !activeCase ? (
            <p className="carousel-state">No case studies in this category yet.</p>
          ) : (
            <>
              <div className="featured-heading">
                <strong>Case #{String(cases.indexOf(activeCase) + 1).padStart(2, '0')}: {activeCase.title}</strong>
                <div>
                  <button type="button" aria-label="Previous case" onClick={() => changeCase(-1)} disabled={visibleCases.length < 2}>‹</button>
                  <button type="button" aria-label="Next case" onClick={() => changeCase(1)} disabled={visibleCases.length < 2}>›</button>
                </div>
              </div>
              <div className="case-images">
                <div className="case-image"><img src={activeCase.beforeImage} alt={`${activeCase.title} before cable management`} /><span className="image-label before">BEFORE: {activeCase.beforeLabel}</span></div>
                <div className="case-image"><img src={activeCase.afterImage} alt={`${activeCase.title} after cable management`} /><span className="image-label after">AFTER: {activeCase.afterLabel}</span></div>
              </div>
            </>
          )}
        </div>
      </section>
      <section className="section recent-section">
        <div className="container">
          <div className="section-heading"><p className="eyebrow">// PORTFOLIO</p><h2>Recent field installations</h2></div>
          <div className="recent-grid">
            {visibleCases.map((item) => (
              <article key={item.id}><img src={item.afterImage} alt={item.title} /><strong>{item.title}</strong><p>14 cables hidden • 90-minute install • 0 floor wires</p></article>
            ))}
          </div>
        </div>
      </section>
      <section className="section process-section">
        <div className="container">
          <div className="section-heading-row"><div className="section-heading"><p className="eyebrow">// PROCESS</p><h2>How every installation runs</h2></div><Link className="button button-primary" to="/booking">Book Your Transformation</Link></div>
          <div className="process-grid">
            <article><span>01 / BOOK &amp; ASSESS</span><h3>Audit &amp; tagging</h3><p>We map equipment, heat zones, dust traps, and trip hazards.</p></article>
            <article><span>02 / PLAN, ROUTE &amp; BUILD</span><h3>Clean de-clutteration</h3><p>We remove old ties and reroute every cable through modular paths.</p></article>
            <article><span>03 / LABEL, LOG &amp; TEST</span><h3>Verify &amp; handover</h3><p>We label cords, test connections, and demonstrate safe equipment swaps.</p></article>
          </div>
        </div>
      </section>
    </main>
  )
}
