import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

export default function TransformationCarousel() {
  const [slides, setSlides] = useState([])
  const [activeIndex, setActiveIndex] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let isMounted = true

    async function loadShowcase() {
      try {
        const response = await fetch('/data/showcase.json')
        if (!response.ok) throw new Error('Could not load showcase data')
        const data = await response.json()
        const showcase = Array.isArray(data) ? data : data.showcase ?? data.transformations
        if (!Array.isArray(showcase)) throw new Error('Showcase data has an invalid format')
        if (isMounted) {
          setSlides(showcase.map((item) => ({
            ...item,
            beforeLabel: item.beforeLabel ?? 'Before cable cleanup',
            afterLabel: item.afterLabel ?? 'After cable cleanup',
          })))
        }
      } catch (requestError) {
        if (isMounted) setError(requestError.message)
      } finally {
        if (isMounted) setLoading(false)
      }
    }

    loadShowcase()
    return () => {
      isMounted = false
    }
  }, [])

  function showPrevious() {
    if (!slides.length) return
    setActiveIndex((index) => (index - 1 + slides.length) % slides.length)
  }

  function showNext() {
    if (!slides.length) return
    setActiveIndex((index) => (index + 1) % slides.length)
  }

  if (loading) return <div className="carousel-state">Loading transformations…</div>
  if (error) return <div className="carousel-state carousel-error">{error}</div>
  if (!slides.length) return <div className="carousel-state">No transformations available.</div>

  const slide = slides[activeIndex]

  return (
    <div className="carousel">
      <div className="carousel-window">
        <div
          className="carousel-track"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
          aria-live="polite"
        >
          {slides.map((item) => (
            <article className="case-slide" key={item.id}>
              <div className="case-image">
                <img src={item.beforeImage} alt={`${item.title} before cable cleanup`} />
                <span className="image-label before">BEFORE: {item.beforeLabel}</span>
              </div>
              <div className="case-image">
                <img src={item.afterImage} alt={`${item.title} after cable cleanup`} />
                <span className="image-label after">AFTER: {item.afterLabel}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
      <div className="case-caption">
        <strong>{slide.title}</strong>
        <NavLinkPlaceholder />
      </div>
      <div className="carousel-bottom">
        <div className="pagination" aria-label={`Slide ${activeIndex + 1} of ${slides.length}`}>
          {slides.map((item, index) => (
            <button
              type="button"
              key={item.id}
              className={index === activeIndex ? 'active' : ''}
              aria-label={`Show slide ${index + 1}`}
              aria-current={index === activeIndex ? 'true' : undefined}
              onClick={() => setActiveIndex(index)}
            />
          ))}
        </div>
        <div className="carousel-controls">
          <button type="button" aria-label="Previous transformation" onClick={showPrevious}>‹</button>
          <button type="button" aria-label="Next transformation" onClick={showNext}>›</button>
        </div>
      </div>
    </div>
  )
}

function NavLinkPlaceholder() {
  return <Link to="/booking">Inspect Case Study →</Link>
}
