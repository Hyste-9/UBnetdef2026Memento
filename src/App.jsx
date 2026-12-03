import { useCallback, useEffect, useState } from 'react'
import cdArtworkUrl from '../assets/ubnetdefCD.png'
import logoUrl from '../logo/NetDef-logo-B (1).png'
import { ArchiveBackdrop, Header } from './ArchiveChrome.jsx'
import { findMember } from './data/members.js'

const HISTORY_URL = `${import.meta.env.BASE_URL}history/`
const HISTORY_PROGRESS = {
  duration: 1450,
  hold: 200,
  steps: [
    { at: 34, text: 'Indexed disc tracks · 2008–2026' },
    { at: 68, text: 'Archive checksum verified' },
    { at: 100, text: 'Timeline mounted · read-only' },
  ],
}
const AUTHENTICATION_PROGRESS = {
  duration: 2100,
  hold: 400,
  steps: [
    { at: 0, text: 'INITIALIZING ARCHIVE...' },
    { at: 26, text: 'LOADING PERSONAL RECORD...' },
    { at: 68, text: 'VERIFYING ARCHIVE...' },
    { at: 100, text: 'ACCESS GRANTED' },
  ],
}

function useArchiveProgress({ duration, hold, steps }, onComplete) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const startedAt = window.performance.now()
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const fillDuration = duration - hold
    let frameId

    function updateProgress(now) {
      const elapsed = Math.max(0, now - startedAt)
      const percent = Math.min(100, (elapsed / fillDuration) * 100)
      const displayedPercent = reduceMotion.matches
        ? steps.reduce((current, { at }) => at <= percent ? at : current, 0)
        : percent
      setProgress(displayedPercent)

      if (percent < 100) frameId = window.requestAnimationFrame(updateProgress)
    }

    frameId = window.requestAnimationFrame(updateProgress)
    const timer = window.setTimeout(onComplete, duration)
    return () => {
      window.cancelAnimationFrame(frameId)
      window.clearTimeout(timer)
    }
  }, [duration, hold, steps, onComplete])

  return progress
}

function ArchiveProgress({ progress, label }) {
  const percentage = Math.floor(progress)

  return (
    <div className="archive-progress">
      <div
        className="archive-progress-track"
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percentage}
      >
        <span className="archive-progress-fill" style={{ transform: `scaleX(${progress / 100})` }} />
      </div>
      <span className="archive-progress-percent" aria-hidden="true">{String(percentage).padStart(3, '0')}%</span>
    </div>
  )
}

function CdArtifact() {
  return (
    <div className="disc-wrap" aria-hidden="true">
      <div className="disc">
        <div className="disc-face">
          <img className="disc-artwork" src={cdArtworkUrl} width={1500} height={1500} alt="" />
        </div>
      </div>
      <p>OPTICAL MEMORY · F26</p>
    </div>
  )
}

function ArchiveLinkCard({ href, title, caption, icon, revealed }) {
  return (
    <a className="archive-card" data-revealed={revealed} href={href}>
      <span className={`archive-card-icon archive-card-icon--${icon}`} aria-hidden="true" />
      <span className="archive-card-copy">
        <strong>{title}</strong>
        <span>{caption}</span>
      </span>
      <span className="archive-card-arrow" aria-hidden="true">→</span>
    </a>
  )
}

function MemberArchive({ id, member }) {
  return (
    <div className="page-shell member-page page-enter">
      <ArchiveBackdrop variant="profile" />
      <Header />
      <main className="member-main">
        <section className="identity-panel">
          <div className="record-kicker">
            <span className="status-dot" /> RECORD FOUND
          </div>
          <p className="system-path">/archives/ta/fall-2026/{id}</p>
          <h1>{member.name}<span className="title-cursor" aria-hidden="true" /></h1>
          <dl className="metadata">
            <div>
              <dt>ROLE</dt>
              <dd>{member.role}</dd>
            </div>
            <div>
              <dt>ACTIVE</dt>
              <dd className="active-period">{member.period}</dd>
            </div>
          </dl>
        </section>

        <CdArtifact />

        <p className="archive-message"><q>{member.message}</q></p>
        <ArchiveLinkCard
          href={import.meta.env.BASE_URL}
          title="Explore the Archives"
          caption="Visit the homepage"
          icon="magnifier"
        />

        <footer className="archive-footer">
          <span>END OF RECORD</span>
          <span>UBNETDEF · 2026</span>
        </footer>
      </main>
    </div>
  )
}

function HistoryArchiveEntry() {
  const [historyReady, setHistoryReady] = useState(false)
  const showHistory = useCallback(() => setHistoryReady(true), [])
  const loadingProgress = useArchiveProgress(HISTORY_PROGRESS, showHistory)
  const progress = historyReady ? 100 : loadingProgress

  return (
    <div className="home-archive-slot">
      <div className="home-mount">
        <p className="home-mount-command" aria-hidden="true">$ ./mount_history.sh</p>
        <div aria-live="polite">
          {HISTORY_PROGRESS.steps.map(({ at, text }) => (
            <p className="home-mount-status" key={at} data-revealed={progress >= at}>
              <span aria-hidden="true">[ OK ]</span> {text}
            </p>
          ))}
        </div>
        <ArchiveProgress progress={progress} label="Loading UBNetDef history" />
      </div>
      <ArchiveLinkCard
        href={HISTORY_URL}
        title="UBNetDef History"
        caption="2008–2026 · Open timeline"
        icon="file"
        revealed={historyReady}
      />
    </div>
  )
}

function ArchiveIndex() {
  return (
    <div className="page-shell landing-page page-enter">
      <ArchiveBackdrop variant="landing" />
      <Header />
      <main className="landing-main">
        <div className="landing-disc" aria-hidden="true">
          <div className="landing-disc-ring" />
          <div className="landing-disc-orbit" />
          <div className="landing-disc-sheen" />
          <div className="landing-disc-hole" />
        </div>
        <section className="landing-message">
          <p className="eyebrow"><span className="status-dot" /> FALL 2026 · PERSONAL ARCHIVE</p>
          <h1>For our past deployments, and future upgrades…</h1>
          <HistoryArchiveEntry />
          <div className="landing-mark" aria-hidden="true">
            <span>UBNETDEF</span>
            <span>ARCHIVE / 2026</span>
          </div>
        </section>
      </main>
      <footer className="home-footer">
        <span>PRESERVED WITH GRATITUDE · UNIVERSITY AT BUFFALO NETWORK DEFENSE</span>
      </footer>
    </div>
  )
}

function AuthenticationStage({ onComplete }) {
  const progress = useArchiveProgress(AUTHENTICATION_PROGRESS, onComplete)
  const percentage = Math.floor(progress)

  return (
    <main className="boot-screen page-enter">
      <ArchiveBackdrop variant="authentication" />
      <div className="boot-glow" aria-hidden="true" />
      <section className="boot-terminal">
        <img className="boot-logo" src={logoUrl} alt="UBNetDef" />
        <div className="boot-copy">
          <p className="eyebrow">UBNETDEF ARCHIVES · F26</p>
          <div className="boot-log" aria-live="polite">
            {AUTHENTICATION_PROGRESS.steps.map(({ at, text }) => (
              <p className="boot-line" key={at} data-revealed={percentage >= at}>
                <span aria-hidden="true">›</span> {text}
                {at === 100 && <span className="cursor" aria-hidden="true" />}
              </p>
            ))}
          </div>
          <ArchiveProgress progress={progress} label="Loading personal archive" />
        </div>
        <button className="skip-button" type="button" onClick={onComplete}>
          Skip authentication <span aria-hidden="true">→</span>
        </button>
      </section>
    </main>
  )
}

function InvalidArchive({ requestedId }) {
  return (
    <div className="page-shell error-page page-enter">
      <ArchiveBackdrop variant="profile" />
      <Header />
      <main className="error-main">
        <div className="error-code">404 / RECORD NOT FOUND</div>
        <h1>This disc is quiet.</h1>
        <p>We couldn’t find an archive for <code>{requestedId.trim() || 'that member'}</code>. Check the NFC link or return home.</p>
        <a className="primary-link" href={import.meta.env.BASE_URL}>Return home <span>→</span></a>
      </main>
    </div>
  )
}

export default function App() {
  const requestedId = new URLSearchParams(window.location.search).get('member')
  const member = findMember(requestedId)
  const [archiveReady, setArchiveReady] = useState(false)
  const openArchive = useCallback(() => setArchiveReady(true), [])

  if (member) {
    return archiveReady
      ? <MemberArchive id={requestedId.trim().toLowerCase()} member={member} />
      : <AuthenticationStage onComplete={openArchive} />
  }
  if (requestedId !== null) return <InvalidArchive requestedId={requestedId} />
  return <ArchiveIndex />
}
