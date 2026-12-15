export type TabId =
  | 'cv'
  | 'darkwow'
  | 'rholo'
  | 'rcash'
  | 'rgen'
  | 'rshare'
  | 'rsure'
  | 'azoth'
  | 'justin'
  | 'mudra'
  | 'research'
  | 'contact'

export const TABS: { id: TabId; label: string }[] = [
  { id: 'cv', label: 'CV' },
  { id: 'darkwow', label: 'DarkWow' },
  { id: 'rholo', label: 'Rholo' },
  { id: 'rcash', label: 'R-Cash' },
  { id: 'rgen', label: 'R-Gen' },
  { id: 'rshare', label: 'R-Share' },
  { id: 'rsure', label: 'R-Sure' },
  { id: 'azoth', label: 'Azoth' },
  { id: 'justin', label: 'Justin model' },
  { id: 'mudra', label: 'Mudra' },
  { id: 'research', label: 'Research' },
  { id: 'contact', label: 'Contact' },
]

export const LEGACY_TAB_ALIASES: Record<string, TabId> = {
  'rchain-rust': 'rholo',
  'rnode-rust': 'rholo',
}

export const PAGE_META: Record<
  TabId,
  { title: string; description: string; path: string }
> = {
  cv: {
    title: 'Patrick Mockridge — Protocol engineer',
    description:
      'Independent protocol engineer working on privacy protocols, consensus systems, formal verification, and numerical provenance. Selected work: DarkWow, Rholo, R-Cash, R-Gen, R-Share, R-Sure, Azoth, Justin model, Mudra.',
    path: '/',
  },
  darkwow: {
    title: 'DarkWow — Patrick Mockridge',
    description:
      'A private bearer-note system: the note is the asset, possession is authority, and no protocol-level administrator can freeze or confiscate it. ZK Box and Purse, a ZK-based identity/oracle/attestation/stablecoin suite, a no-freeze Promissory Note, an o-cap bridge, a per-block Pedersen supply audit, and a Lean 4 proof-status ledger.',
    path: '/darkwow/',
  },
  rholo: {
    title: 'Rholo — Patrick Mockridge',
    description:
      'Rholo is a Rust node for the ρ-calculus, from the RChain lineage: native object capabilities, horizontal scale-out by design, and laws proved at the model and tied to the node.',
    path: '/rholo/',
  },
  rcash: {
    title: 'R-Cash — Patrick Mockridge',
    description:
      'A permissionless multi-currency account and cross-border payments network on Rholo: direct FX pools, local stablecoins, and a transfer contract with one terminal state.',
    path: '/r-cash/',
  },
  rgen: {
    title: 'R-Gen — Patrick Mockridge',
    description:
      'On-chain records for engineering work: a claim records what was done, a credentialed reviewer validates it, and the approved K-Asset keeps its credentials, disputes, and provenance.',
    path: '/r-gen/',
  },
  rshare: {
    title: 'R-Share — Patrick Mockridge',
    description:
      'On-chain booking and rental primitives for Rholo, settled through R-Cash: one booking, escrow, and settlement path for holiday letting, events, ticketing, bike share, car rental, and robotics-as-a-service.',
    path: '/r-share/',
  },
  rsure: {
    title: 'R-Sure — Patrick Mockridge',
    description:
      'On-chain insurance market primitives for Rholo: Lloyd’s-style syndicates, brokers, placing slips, policies, and claims, settled through R-Cash and evidenced by R-Gen.',
    path: '/r-sure/',
  },
  azoth: {
    title: 'Azoth — Patrick Mockridge',
    description:
      'Chemical-engineering calculations in Python and Rust, where every number carries its provenance, with a browser flowsheet editor, an installable Python package, and an agent layer that runs HAZOP studies on the DeepSeek Harness.',
    path: '/azoth-record/',
  },
  justin: {
    title: 'Justin model — Patrick Mockridge',
    description:
      'A physical-commercial model of LNG in transit: boil-off is a closed material and energy ledger, and cargo value is a decision made with only the information available at the time, shown in a simulated fleet and cargo desk.',
    path: '/lng-justin-model-record/',
  },
  mudra: {
    title: 'Mudra — Patrick Mockridge',
    description:
      'A proof-of-trace system for spreadsheets and small programs: a constant-size proof that a committed calculation trace is unchanged.',
    path: '/mudra/',
  },
  research: {
    title: 'Research & Writing — Patrick Mockridge',
    description:
      'Research and writing on the Romeo–Juliet critical risk-analysis framework, network influence, secrecy, compromise, the Ingenesist/UNISS simulations, an NFL Big Data Bowl entry on the Combine pressure signal and playing-time allocation gap, and a free-agent valuation of the role premium.',
    path: '/research/',
  },
  contact: {
    title: 'Enquiries — Patrick Mockridge',
    description: 'Protocol review, rescue, verification, and advisory enquiries.',
    path: '/contact/',
  },
}

export function pathForTab(tab: TabId): string {
  return PAGE_META[tab].path
}

export function tabForPath(pathname: string): TabId | null {
  const normalized = pathname.endsWith('/') ? pathname : `${pathname}/`
  const entry = (Object.entries(PAGE_META) as [TabId, (typeof PAGE_META)[TabId]][]).find(
    ([, meta]) => meta.path === normalized,
  )
  return entry ? entry[0] : null
}

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]

export function formatUpdated(iso: string): string {
  const [year, month, day] = iso.split('-').map(Number)
  return `${day} ${MONTHS[month - 1]} ${year}`
}

export function formatMonthYear(iso: string): string {
  const [year, month] = iso.split('-').map(Number)
  return `${MONTHS[month - 1]} ${year}`
}

// Injected at build time from git history, so the dates update themselves.
export const SITE_UPDATED = __SITE_UPDATED__

export function tabUpdated(tab: TabId): string | null {
  return __TAB_UPDATED__[tab] ?? null
}

export const SITE = {
  name: 'Patrick Mockridge',
  location: 'Aberystwyth, Wales',
  email: 'patrickmockridge@gmail.com',
  url: 'https://patrickmockridge.github.io/',
  links: {
    github: 'https://github.com/PatrickMockridge',
    substack: 'https://technologytruth.substack.com/',
    geocymru: 'https://patrickmockridge.github.io/geocymru/',
    scalarphysics: 'https://patrickmockridge.github.io/scalarphysics/',
    pokerRangeAnalyzer: 'https://patrickmockridge.github.io/poker-range-analyzer/',
    darkwowRepo: 'https://github.com/PatrickMockridge/DarkWow',
    rholoRepo: 'https://github.com/rhovision-org/rholo',
    rholoSite: 'https://rholo.org/',
    rcashRepo: 'https://github.com/rhovision-org/r-cash',
    rgenRepo: 'https://github.com/rhovision-org/r-gen',
    rshareRepo: 'https://github.com/rhovision-org/r-share',
    rsureRepo: 'https://github.com/rhovision-org/r-sure',
    azothRepo: 'https://github.com/PatrickMockridge/Azoth',
    azothEditor: 'https://patrickmockridge.github.io/azoth/',
    azothPyPI: 'https://pypi.org/project/azoth-engine/',
    justinRepo: 'https://github.com/PatrickMockridge/lng-justin-model',
    justinDemo: 'https://patrickmockridge.github.io/lng-justin-model/',
    mudraRepo: 'https://github.com/PatrickMockridge/Mudra',
    romeoArchive:
      'https://app.ardrive.io/#/drives/3783e4d5-2ce0-405c-854a-94eb5a4f4b1a?name=Romeo+Juliet+Framework',
    romeoPlaylist:
      'https://www.youtube.com/playlist?list=PLS0PrDysL4A3r9Ntdb159vsT2lmQK3zAW',
    ingenesistArchive:
      'https://app.ardrive.io/#/drives/57a3e07f-7adb-4bcf-b013-154869c56e33?name=Ingenesist+Project',
    neqsimIssues:
      'https://github.com/equinor/neqsim/issues?q=author%3APatrickMockridge',
    gorki: 'https://github.com/Gorki-Project',
    gorkiLegacy: 'https://github.com/Gorki-Project/legacy',
    rgov: 'https://github.com/rhovision-org/rgov',
    rgovPost: 'https://technologytruth.substack.com/p/rgov-and-rhobot',
    testnetStatus: 'https://testnet.rhobot.net/status',
    nflBigDataBowl: 'https://github.com/PatrickMockridge/nfl-big-data-bowl-2027',
    nflBigDataBowlWriteup:
      'https://github.com/PatrickMockridge/nfl-big-data-bowl-2027/blob/main/writeup/submission.md',
    nflFreeAgency:
      'https://github.com/PatrickMockridge/nfl-big-data-bowl-2027/blob/main/implications/free_agency/README.md',
    nflBigDataBowlNotebook:
      'https://www.kaggle.com/code/patrickm/nfl-bdb-2027-combine-allocation-price',
    nflBigDataBowlCompetition:
      'https://www.kaggle.com/competitions/nfl-big-data-bowl-2027',
  },
} as const

export const MAILTO = `mailto:${SITE.email}`
