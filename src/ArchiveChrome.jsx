import logoUrl from '../logo/NetDef-logo-B (1).png'

export function Header() {
  return (
    <header className="site-header">
      <a className="brand" href={import.meta.env.BASE_URL} aria-label="UBNetDef Archives home">
        <img src={logoUrl} alt="UBNetDef" />
        <span>ARCHIVES</span>
      </a>
      <span className="collection-mark">TA / F26</span>
    </header>
  )
}

export function ArchiveBackdrop({ variant = 'profile' }) {
  return (
    <div className={`archive-backdrop archive-backdrop--${variant}`} aria-hidden="true">
      <span className="backdrop-wisp" />
    </div>
  )
}
