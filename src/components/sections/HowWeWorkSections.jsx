import { PrimaryButton } from '../Buttons'
import './HowWeWorkSections.css'

const workStages = [
  {
    number: '01',
    title: 'Get to know your business',
    description:
      'We listen to your goals, learn how your team works, and map the parts that are slowing things down. No technical brief required.',
    client: 'You bring the context. We ask the right questions.',
  },
  {
    number: '02',
    title: 'Find the right opportunity',
    description:
      'Together, we choose a useful place to start. We look at the value, effort, and fit for your team before recommending AI, automation, software, or a simpler process.',
    client: 'You get a clear recommendation, not a one-size-fits-all pitch.',
  },
  {
    number: '03',
    title: 'Agree on the plan',
    description:
      'We turn the idea into a practical plan: what we are building, how it fits your existing tools, what it will take, and how we will know it is working.',
    client: 'You review the scope and milestones before work begins.',
  },
  {
    number: '04',
    title: 'Build it together',
    description:
      'We create the solution in manageable steps, share progress, and invite your feedback along the way. That keeps the work grounded in how your business really operates.',
    client: 'You can see what is taking shape and help steer it.',
  },
  {
    number: '05',
    title: 'Launch, learn, improve',
    description:
      'We test the solution with real workflows, help your team get comfortable using it, and make improvements as you learn what works best.',
    client: 'You have a clear handover and a path for what comes next.',
  },
]

const partnershipPrinciples = [
  {
    number: 'A',
    title: 'Plain language',
    description: 'We explain the choices, trade-offs, and next steps without burying you in technical jargon.',
  },
  {
    number: 'B',
    title: 'Built around your team',
    description: 'The solution should make everyday work easier for the people who will actually use it.',
  },
  {
    number: 'C',
    title: 'Useful progress first',
    description: 'We focus on solving a real business need, then grow the solution when it makes sense.',
  },
]

export function HowWeWorkHeroSection() {
  return (
    <section className="how-work-hero" aria-labelledby="how-work-title">
      <div className="container how-work-hero__inner">
        <div className="how-work-hero__copy">
          <span className="eyebrow">HOW WE WORK</span>
          <h1 id="how-work-title">
            Your business comes first. <em>The technology follows.</em>
          </h1>
          <p>
            We take time to understand what you do, where work gets stuck, and what a better
            outcome looks like. Then we shape a solution around your business—not the other
            way around.
          </p>
          <div className="how-work-hero__actions">
            <PrimaryButton to="/contact">Talk Through Your Challenge</PrimaryButton>
            <a className="button secondary-button" href="#our-process">
              <span>See How It Works</span>
            </a>
          </div>
          <div className="how-work-hero__note">
            <span>START WITH A CONVERSATION</span>
            <span aria-hidden="true" />
            <span>NO TECHNICAL BRIEF NEEDED</span>
          </div>
        </div>

        <div className="how-work-hero__visual" aria-label="An example of a clearer client enquiry workflow">
          <div className="how-work-hero__visual-head">
            <span className="how-work-hero__visual-label">A BETTER WAY TO WORK</span>
            <span className="how-work-hero__visual-status"><i aria-hidden="true" /> IN SYNC</span>
          </div>
          <div className="how-work-flow">
            <div className="how-work-flow__card">
              <span className="how-work-flow__icon" aria-hidden="true">01</span>
              <div>
                <span>THE START</span>
                <strong>New enquiry arrives</strong>
              </div>
            </div>
            <div className="how-work-flow__connector" aria-hidden="true"><i /></div>
            <div className="how-work-flow__card how-work-flow__card--highlight">
              <span className="how-work-flow__icon" aria-hidden="true">02</span>
              <div>
                <span>THE SYSTEM</span>
                <strong>Details reach the right people</strong>
              </div>
            </div>
            <div className="how-work-flow__connector" aria-hidden="true"><i /></div>
            <div className="how-work-flow__card">
              <span className="how-work-flow__icon" aria-hidden="true">03</span>
              <div>
                <span>THE OUTCOME</span>
                <strong>Follow-up happens on time</strong>
              </div>
            </div>
          </div>
          <div className="how-work-hero__visual-foot">
            <span>Designed around your real process</span>
            <span aria-hidden="true">↗</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export function HowWeWorkApproachSection() {
  return (
    <section className="how-work-approach" aria-labelledby="how-work-approach-title">
      <div className="container how-work-approach__inner">
        <div className="how-work-approach__heading">
          <span className="eyebrow">A BUSINESS-FIRST PARTNERSHIP</span>
          <h2 id="how-work-approach-title">
            First, we learn how work <em>actually gets done.</em>
          </h2>
        </div>
        <div className="how-work-approach__copy">
          <p>
            The best solution starts with your goals, your people, and the way your business
            runs today. We get close to the details so we can take ownership of the problem
            with you—not arrive with a pre-picked tool.
          </p>
          <div className="how-work-approach__priorities" aria-label="What we learn about your business">
            <span>Your goals</span>
            <span>Your workflows</span>
            <span>Your constraints</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export function HowWeWorkTimelineSection() {
  return (
    <section className="how-work-process" id="our-process" aria-labelledby="how-work-process-title">
      <div className="container">
        <div className="how-work-process__intro">
          <div>
            <span className="eyebrow">A CLEAR PATH FROM IDEA TO IMPACT</span>
            <h2 id="how-work-process-title">Here’s what working together <em>looks like.</em></h2>
          </div>
          <p>
            You will know what happens next, what we need from you, and how each step moves
            your business toward the outcome you want.
          </p>
        </div>

        <div className="how-work-process__layout">
          <ol className="how-work-stages">
            {workStages.map((stage) => (
              <li className="how-work-stage" key={stage.number}>
                <span className="how-work-stage__number">{stage.number}</span>
                <div className="how-work-stage__content">
                  <h3>{stage.title}</h3>
                  <p>{stage.description}</p>
                  <span className="how-work-stage__client">{stage.client}</span>
                </div>
              </li>
            ))}
          </ol>

          <aside className="how-work-process__aside" aria-label="What you can expect">
            <span className="how-work-process__aside-kicker">GOOD WORK, MADE CLEAR</span>
            <h3>You stay involved. We keep things moving.</h3>
            <p>
              No disappearing act, no surprise handover. We work with you at each important
              decision, so the finished solution feels right for your business and your team.
            </p>
            <div className="how-work-process__aside-rule" aria-hidden="true" />
            <span className="how-work-process__aside-foot">A PARTNER THROUGH THE WHOLE JOURNEY</span>
          </aside>
        </div>
      </div>
    </section>
  )
}

export function HowWeWorkCriteriaSection() {
  return (
    <section className="how-work-principles" aria-labelledby="how-work-principles-title">
      <div className="container">
        <div className="how-work-principles__heading">
          <span className="eyebrow">WHAT YOU CAN EXPECT FROM US</span>
          <h2 id="how-work-principles-title">A thoughtful process. <em>Work that matters.</em></h2>
        </div>
        <div className="how-work-principles__grid">
          {partnershipPrinciples.map((principle) => (
            <article className="how-work-principle" key={principle.number}>
              <span className="how-work-principle__number">{principle.number}</span>
              <h3>{principle.title}</h3>
              <p>{principle.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function HowWeWorkFinalSection() {
  return (
    <section className="how-work-final" aria-labelledby="how-work-final-title">
      <div className="container">
        <div className="how-work-final__panel">
          <div>
            <span className="eyebrow">START WHERE YOU ARE</span>
            <h2 id="how-work-final-title">Bring us the challenge. <em>We’ll help find the next step.</em></h2>
          </div>
          <div className="how-work-final__action">
            <p>
              You do not need a finished plan or the perfect technical words. Tell us what
              you would like to make easier, and we can work it out together.
            </p>
            <PrimaryButton to="/contact">Let’s Talk About Your Business</PrimaryButton>
          </div>
        </div>
      </div>
    </section>
  )
}
