import { PrimaryButton } from '../Buttons'
import { MascotGraphic } from '../motion-graphics/MascotGraphic'
import './AboutSections.css'

const pointOfView = [
  {
    number: '01',
    title: 'Question the obvious',
    description: 'We look past the workaround to find why everyday work is harder than it needs to be.',
  },
  {
    number: '02',
    title: 'Stay curious',
    description: 'We explore emerging technology, but never confuse new with useful.',
  },
  {
    number: '03',
    title: 'Make it usable',
    description: 'A clever system only matters when it fits real people and real work.',
  },
]

export function AboutHeroSection() {
  return (
    <section className="about-page-hero" aria-labelledby="about-page-title">
      <div className="container about-page-hero__inner">
        <div className="about-page-hero__copy">
          <span className="eyebrow">ABOUT AUTOMATEMIND</span>
          <h1 id="about-page-title">
            We start with a better question: <em>“What if this could be easier?”</em>
          </h1>
          <p>
            AutomateMind explores AI, automation, and software to turn promising ideas into
            practical improvements—always with the people doing the work in mind.
          </p>
          <span className="about-page-hero__signature">CURIOUS BY DESIGN. PRACTICAL BY NATURE.</span>
        </div>

        <div className="about-mindset-card" aria-hidden="true">
          <div className="about-mindset-card__top">
            <span>OUR POINT OF VIEW</span>
            <span className="about-mindset-card__live"><i />01 — 03</span>
          </div>
          <div className="about-mindset-card__thought">
            <div>
              <span>Good technology begins with</span>
              <strong>better questions.</strong>
            </div>
            <span className="about-mindset-card__mascot">
              <MascotGraphic variant="blue" label="" />
            </span>
          </div>
          <div className="about-mindset-card__steps">
            <div><i>01</i><span>Notice friction</span></div>
            <span className="about-mindset-card__arrow" aria-hidden="true">→</span>
            <div><i>02</i><span>Rethink the routine</span></div>
            <span className="about-mindset-card__arrow" aria-hidden="true">→</span>
            <div><i>03</i><span>Make it work better</span></div>
          </div>
          <div className="about-mindset-card__bottom">
            <span>PEOPLE FIRST</span>
            <span>TECH WITH PURPOSE</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export function AboutPointOfViewSection() {
  return (
    <section className="about-point-of-view" aria-labelledby="about-point-of-view-title">
      <div className="container">
        <div className="about-point-of-view__heading">
          <div>
            <span className="eyebrow">HOW WE THINK</span>
            <h2 id="about-point-of-view-title">Our edge is <em>how we look at the problem.</em></h2>
          </div>
          <p>
            We don’t chase technology for its own sake. We search for a clearer, more useful
            way forward.
          </p>
        </div>

        <div className="about-point-of-view__grid">
          {pointOfView.map((principle) => (
            <article className="about-point" key={principle.number}>
              <span className="about-point__number">{principle.number}</span>
              <h3>{principle.title}</h3>
              <p>{principle.description}</p>
            </article>
          ))}
        </div>

        <div className="about-page-cta">
          <div>
            <span className="eyebrow">A BETTER WAY MIGHT BE CLOSER THAN YOU THINK</span>
            <h3>Have a “what if?”</h3>
          </div>
          <PrimaryButton to="/contact">Explore It With Us</PrimaryButton>
        </div>
      </div>
    </section>
  )
}
