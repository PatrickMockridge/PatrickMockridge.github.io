import { ComparisonTable, type ComparisonRow } from '../components/ComparisonTable'
import { EvidenceTable } from '../components/EvidenceTable'
import { Figure } from '../components/Figure'
import { MethodRefrain } from '../components/MethodRefrain'
import { Section } from '../components/Section'
import { TitleBlock } from '../components/TitleBlock'
import { WhatWhy } from '../components/WhatWhy'
import { justin, justinEvidence } from '../data/projects'

const CONTRAST_COLUMNS = [
  { label: 'Measure' },
  { label: 'A static cargo value' },
  { label: 'The Justin model' },
]

const CONTRAST_ROWS: ComparisonRow[] = [
  {
    key: 'boil-off',
    header: 'Boil-off',
    cells: [
      'A fixed percentage per day.',
      'Heat in, equilibrium through Azoth each tick, four dispositions, a ledger that closes.',
    ],
  },
  {
    key: 'destination',
    header: 'Destination',
    cells: [
      'The best hub, chosen with the price known.',
      'Chosen with the information available; a later price cannot change an earlier choice.',
    ],
  },
  {
    key: 'time',
    header: 'Time',
    cells: [
      'One step from load to discharge.',
      'Fixed ticks; pausing or splitting an advance changes nothing.',
    ],
  },
  {
    key: 'cost',
    header: 'Cost of lost cargo',
    cells: [
      'Fuel price times tonnes lost.',
      'Replacement value: restore the departure cargo and value both under the same information.',
    ],
  },
]

const CONTRAST_NOTE =
  'The demo market has one reveal and two outcomes and is not checked for no-arbitrage.'

export function JustinTab() {
  return (
    <>
      <TitleBlock
        descriptor="LNG cargo trading model"
        title="Justin model"
        subtitle="A model of LNG cargo trading in transit: boil-off as a physical ledger, cargo value at each decision, and a simulated fleet and cargo desk."
        metadata={[
          { label: 'Role', value: 'Design, implementation' },
          { label: 'Period', value: '2026' },
          {
            label: 'Status',
            value: 'Demonstration; simulated data throughout; not calibrated; AGPL-3.0-only',
          },
          {
            label: 'Demo',
            value: (
              <a href={justin.demo} target="_blank" rel="noopener noreferrer">
                patrickmockridge.github.io/lng-justin-model
              </a>
            ),
          },
          {
            label: 'Repository',
            value: (
              <a href={justin.repo} target="_blank" rel="noopener noreferrer">
                github.com/PatrickMockridge/lng-justin-model
              </a>
            ),
          },
          {
            label: 'Documentation',
            value: (
              <a href={justin.docs} target="_blank" rel="noopener noreferrer">
                docs/
              </a>
            ),
          },
        ]}
      >
        <WhatWhy
          what={
            <>
              An LNG cargo model with two halves: a Rust core that tracks boil-off and
              values sale and diversion decisions, and a browser cargo desk that runs it on
              a simulated fleet with bids, diversions and a trade book.
            </>
          }
          why={
            <>
              Boil-off changes an LNG cargo continuously, and a cargo at sea can still be
              redirected or sold as prices move. The model prices both: boil-off through a
              closed material and energy balance, and decisions using only the prices
              known at the time. In the reference case — 4.0e9 mol (about 70,000 tonnes)
              on a three-day leg at $9/GJ with a ±$3/GJ spread — the cargo is worth $45.1M
              with destination choice and $33.9M committed to one hub.
            </>
          }
          combination={
            <>
              Rust core + Azoth equilibrium (pinned revision) + fixed-tick voyage ledger +
              decision valuation + simulated cargo desk with a separate advisory valuation
              worker.
            </>
          }
        />
      </TitleBlock>

      <MethodRefrain />

      <Section number="1" title="The difference" id="justin-difference">
        <ComparisonTable
          variant="contrast"
          caption="Table 1. A static cargo value and a decision-based voyage model."
          columns={CONTRAST_COLUMNS}
          rows={CONTRAST_ROWS}
          note={CONTRAST_NOTE}
        />
      </Section>

      <Section number="2" title="How it works" id="justin-model">
        <ul className="prose">
          <li>
            <strong>Cargo and chemistry.</strong> Four components (methane, ethane,
            propane, nitrogen) as a saturated liquid. Azoth, pinned to one revision,
            supplies the Peng-Robinson equation of state and the equilibrium calculation.
            The core inverts Azoth’s bubble pressure to find the bubble temperature,
            because the pinned solver refuses methane-rich mixtures at these pressures.
          </li>
          <li>
            <strong>Boil-off.</strong> Each tick adds heat{' '}
            <code>UA (T_sea − T_cargo) dt</code> to the tank and recomputes equilibrium.
            Vapour is burned in the engines, burned to drive the reliquefier, reliquefied
            and returned, or vented. The ledger closes in material, species and energy;
            heat rejected is calculated from enthalpies, not assumed.
          </li>
          <li>
            <strong>Voyage and information.</strong> Time advances in fixed ticks, and a
            decision stops the clock. The market path is stored apart from the operator’s
            belief, so changing an unrevealed outcome changes neither the value nor the
            action. The demo has one reveal and two outcomes.
          </li>
          <li>
            <strong>Value.</strong> Value is the best action using the information
            available at each decision; at a hub the cargo sells at the hub price. Option
            value is flexible value minus the best single-hub commitment, and is zero once
            the branch is revealed. A mid-leg position is valued without moving the clock.
          </li>
          <li>
            <strong>Boil-off cost.</strong> Not a fuel price per tonne. The session
            restores the departure cargo and values both cargoes under the same information
            and remaining choices; the difference is the value of the material no longer
            aboard.
          </li>
          <li>
            <strong>Boundaries.</strong> Operations know no prices; valuation does no
            thermodynamics; bindings carry no logic. The desk renders snapshots, and a
            deterministic commercial authority owns bids, instructions and limits. Only an
            effective diversion changes the ship’s course.
          </li>
        </ul>
      </Section>

      <Section number="3" title="The demo" id="justin-desk">
        <div className="prose">
          <p>
            The demo at{' '}
            <a href={justin.demo} target="_blank" rel="noopener noreferrer">
              patrickmockridge.github.io/lng-justin-model
            </a>{' '}
            shows 26 simulated carriers on validated sea routes, including Suez and Panama
            transits. Routes clear the same land polygons the map draws, and the land,
            routes, MapLibre build and WebAssembly core are served from the site. The work
            queue orders expiring bids, diversion deadlines and unresolved instructions by
            simulation deadline. The cargo market keeps indicative quotes separate from
            firm versioned bids; the review sheet shows the exact instrument version,
            terms, limits and what submission does; the trade book holds agreements,
            contracts, obligations and commitments. Pausing the simulation bar freezes the
            market and the ships together.
          </p>
          <p>
            A deterministic commercial authority owns bids, instructions, reservations,
            agreements, contracts and risk limits. Advisory valuations run in a separate
            worker that calls the Rust core with the accepted snapshot’s physical state,
            the diversion terms and a versioned assumption set; it never writes a bid,
            limit, route or instruction. Simulated buyers are generated from the scenario
            seed and never read the desk’s valuation. On a stale connection, amounts are
            masked and new actions are blocked without rewriting bid validity or commercial
            state. Everything is simulated, using one labelled delivered-ex-ship
            whole-cargo sale template.
          </p>
        </div>
      </Section>

      <Section number="4" title="Provenance" id="justin-provenance">
        <div className="prose">
          <p>
            Azoth, pinned to one revision, supplies the property and equilibrium
            calculations; the core does not copy its correlations. The Rust core, voyage
            session, WebAssembly and Python bindings, simulator, commercial authority and
            desk are this project’s work. The reference voyage is a constructed case, not a
            vessel fixture or market observation; its inputs are in the provenance
            document. Land outlines are Natural Earth (public domain). The code is
            AGPL-3.0-only; the pinned Azoth revision is AGPL-3.0-or-later.
          </p>
        </div>
      </Section>

      <Section number="5" title="Evidence" id="justin-evidence">
        <EvidenceTable
          rows={justinEvidence}
          caption="Justin model evidence"
          note="Sources: repository README, model and provenance documents, test suites. All demonstration data is simulated; the reference case is constructed, not observed."
        />
        <Figure id="justin-pipeline" caption="Figure 1. The model, abridged.">
          <div
            className="pipeline"
            role="img"
            aria-label="Pipeline: cargo and ship conditions; Azoth equilibrium each tick; closed disposition ledger; decision under hidden prices; flexible value, option value, and boil-off counterfactual."
          >
            <span className="pipeline-step">Cargo + ship conditions</span>
            <span className="pipeline-arrow" aria-hidden="true">
              →
            </span>
            <span className="pipeline-step">Azoth equilibrium per tick</span>
            <span className="pipeline-arrow" aria-hidden="true">
              →
            </span>
            <span className="pipeline-step">Closed disposition ledger</span>
            <span className="pipeline-arrow" aria-hidden="true">
              →
            </span>
            <span className="pipeline-step">Decision under hidden prices</span>
            <span className="pipeline-arrow" aria-hidden="true">
              →
            </span>
            <span className="pipeline-step">Flexible · option · boil-off value</span>
          </div>
        </Figure>
      </Section>

      <Section number="6" title="Limits" id="justin-limits">
        <ul className="prose">
          <li>
            Not calibrated to a ship, terminal or cargo specification; reference inputs
            are constructed.
          </li>
          <li>
            Four components; saturated-liquid tank with no vapour heel or pressure
            dynamics; black-box reliquefier; one leg duration; one reveal and two outcomes.
          </li>
          <li>
            The market is an explicit scenario outside the model and is not checked for
            no-arbitrage.
          </li>
          <li>
            All fleet and commercial data is simulated: no real AIS, cargo, contract or
            market feed. Routes are for display only; canal rules follow dated Suez and
            Panama snapshots and omit booking, queues, tolls, weather, currents and
            navigation safety.
          </li>
          <li>
            The commercial demo has one sale template and simulated terminal acceptance; no
            cash, payment, credit, margin, settlement, invoicing or P&amp;L, buyer offers,
            partial cargoes, counteroffers, amendments or derivatives. Risk limits use
            reservations and commitments, not model value.
          </li>
          <li>
            The project timescale is not built: contracts, capacity sharing, third-party
            volume, CAPEX, financing and tax are later work.
          </li>
          <li>
            Not a trading recommendation or project valuation. AGPL-3.0-only has commercial
            implications for proprietary integration.
          </li>
        </ul>
      </Section>

      <Section number="7" title="Links" id="justin-links">
        <ul className="link-list">
          <li>
            <a href={justin.demo} target="_blank" rel="noopener noreferrer">
              Live demonstration
            </a>
          </li>
          <li>
            <a href={justin.repo} target="_blank" rel="noopener noreferrer">
              Repository
            </a>
          </li>
          <li>
            <a href={justin.model} target="_blank" rel="noopener noreferrer">
              Model definitions and verification
            </a>
          </li>
          <li>
            <a href={justin.commercial} target="_blank" rel="noopener noreferrer">
              Commercial model
            </a>
          </li>
          <li>
            <a href={justin.provenance} target="_blank" rel="noopener noreferrer">
              Reference inputs and provenance
            </a>
          </li>
          <li>
            <a href={justin.canals} target="_blank" rel="noopener noreferrer">
              Canal model
            </a>
          </li>
          <li>
            <a href={justin.contract} target="_blank" rel="noopener noreferrer">
              Fleet UI contract
            </a>
          </li>
          <li>
            <a href={justin.ui} target="_blank" rel="noopener noreferrer">
              UI specification
            </a>
          </li>
          <li>
            <a href={justin.demoCase} target="_blank" rel="noopener noreferrer">
              Demo case
            </a>
          </li>
          <li>
            <a href={justin.docs} target="_blank" rel="noopener noreferrer">
              Documentation directory
            </a>
          </li>
        </ul>
      </Section>
    </>
  )
}
