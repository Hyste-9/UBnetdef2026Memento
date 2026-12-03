import { StrictMode, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArchiveBackdrop, Header } from './ArchiveChrome.jsx'
import { earlyContributors, historyEras, historyIntroduction } from './data/history.js'
import './styles.css'
import './history.css'

function HistoryCopy({ blocks = [] }) {
  return blocks.map((block) => (
    Array.isArray(block) ? (
      <ul className="history-copy" key={block[0]}>
        {block.map((item) => <li key={item}>{item}</li>)}
      </ul>
    ) : <p className="history-copy" key={block}>{block}</p>
  ))
}

function HistoryEra({ era }) {
  const [expanded, setExpanded] = useState(false)
  const detailsId = `history-details-${era.id}`

  return (
    <li className="history-era" id={era.id}>
      <p className="history-year">{era.period}</p>
      <div>
        <h3>
          <button
            className="history-toggle"
            type="button"
            aria-expanded={expanded}
            aria-controls={detailsId}
            onClick={() => setExpanded((open) => !open)}
          >
            {era.title}
            <span className="history-toggle-icon" aria-hidden="true" />
          </button>
        </h3>
        <div className="history-era-details" id={detailsId} inert={!expanded}>
          <div className="history-era-copy">
            <HistoryCopy blocks={era.copy} />
            {era.events?.map((event) => (
              <div className="history-event" key={event.title}>
                <p className="history-date">{event.date}</p>
                <h4>{event.title}</h4>
                <HistoryCopy blocks={event.copy} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </li>
  )
}

function HistoryPage() {
  useEffect(() => {
    const anchor = window.location.hash.slice(1)
    if (anchor) document.getElementById(anchor)?.scrollIntoView()
  }, [])

  return (
    <div className="page-shell">
      <ArchiveBackdrop />
      <Header />
      <main className="history-main">
        <header className="history-hero">
          <p className="eyebrow">2008–2026</p>
          <h1>UBNetDef History</h1>
          <p className="history-deck">From a small competition team to a cybersecurity community.</p>
          <HistoryCopy blocks={historyIntroduction} />
          <p className="history-motto">Learn. Have Fun. Be Competitive.</p>
        </header>

        <section className="history-section" aria-labelledby="journey">
          <h2 id="journey">Our Journey</h2>
          <nav className="history-nav" aria-label="Jump to an era">
            <a className="archive-text-link" href="#2008-2009">2008–2013</a>
            <a className="archive-text-link" href="#2014">2014–2019</a>
            <a className="archive-text-link" href="#2020">2020–2026</a>
            <a className="archive-text-link" href="#community">Early contributors</a>
          </nav>
          <ol className="history-timeline" role="list">
            {historyEras.map((era) => <HistoryEra key={era.id} era={era} />)}
          </ol>
        </section>

        <section className="history-section history-community" id="community" aria-labelledby="community-heading">
          <h2 id="community-heading">Built by a Community</h2>
          <p className="history-copy">UBNetDef’s growth has been made possible through the dedication of faculty, students, alumni, and industry professionals.</p>
          <dl className="history-contributors">
            {earlyContributors.map(({ name, contribution }) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{contribution}</dd>
              </div>
            ))}
          </dl>
          <p className="history-copy">Their contributions established a foundation that generations of students, instructors, alumni, and volunteers have continued to build upon.</p>
        </section>

        <section className="history-section history-thanks" aria-labelledby="thanks-heading">
          <h2 id="thanks-heading">Thank you!!!</h2>
          <p className="history-copy">The TAs, alumni, volunteers, and everyone who has given their time to UBNetDef or the Systems Security course helped students get unstuck, kept the labs running, and made competitions happen.</p>
          <p className="history-copy">Much of that work happened behind the scenes. It shaped what the next group of students got to learn and do here. You’re part of this history.</p>
        </section>

        <footer className="history-source">
          <p>Based on the historical records compiled by David Murray.</p>
          <a className="archive-text-link" href={import.meta.env.BASE_URL}>Back to Archives</a>
        </footer>
      </main>
    </div>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HistoryPage />
  </StrictMode>,
)
