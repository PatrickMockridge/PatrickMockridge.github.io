import { MAILTO, SITE, SITE_UPDATED, formatMonthYear, pathForTab } from '../data/site'
import { ThemeToggle } from './ThemeToggle'

export function HeaderLine() {
  return (
    <header className="window-header">
      <a className="brand" href={pathForTab('cv')}>
        {SITE.name}
      </a>
      <nav className="header-links" aria-label="Contact and links">
        <a href={SITE.links.github} target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href={SITE.links.substack} target="_blank" rel="noopener noreferrer">Substack</a>
        <a href={SITE.links.geocymru} target="_blank" rel="noopener noreferrer">geocymru</a>
        <a href={SITE.links.scalarphysics} target="_blank" rel="noopener noreferrer">scalarphysics</a>
        <a href={SITE.links.pokerRangeAnalyzer} target="_blank" rel="noopener noreferrer">poker-range-analyzer</a>
        <a href={MAILTO}>Email</a>
        <a href="/cv.pdf" target="_blank" rel="noopener noreferrer">CV (PDF)</a>
        {SITE_UPDATED ? (
          <span className="header-date">{formatMonthYear(SITE_UPDATED)}</span>
        ) : null}
        <ThemeToggle />
      </nav>
    </header>
  )
}
