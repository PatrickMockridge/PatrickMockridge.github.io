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
      'A fixed percentage per day, applied to arrival.',
      'Heat enters through the tank, equilibrium is recomputed each tick through Azoth, and vapour is burned, reliquefied or vented with a ledger that closes.',
    ],
  },
  {
    key: 'destination',
    header: 'Destination',
    cells: [
      'The best hub, chosen with the price already known.',
      'The decision is valued using only the information available when it is made; a price revealed later cannot change the earlier choice.',
    ],
  },
  {
    key: 'time',
    header: 'Time',
    cells: [
      'One arithmetic step from load to discharge.',
      'Fixed model ticks: pausing, changing speed or splitting an advance leaves the physical sequence unchanged.',
    ],
  },
  {
    key: 'cost',
    header: 'Cost of lost cargo',
    cells: [
      'Fuel price times tonnes lost.',
      'A replacement-value counterfactual: restore the departure cargo and value both cargoes under the same information and remaining choices.',
    ],
  },
]

const CONTRAST_NOTE =
  'The demonstration has one reveal and two outcomes; its scenario market is explicit and is not checked for no-arbitrage.'

export function JustinTab() {
  return (
    <>
      <TitleBlock
        descriptor="LNG cargo model"
        title="Justin model"
        subtitle="A physical and commercial model of LNG in transit: boil-off is a closed material and energy ledger, and cargo value is a decision made with only the information available at the time."
        metadata={[
          { label: 'Role', value: 'Design, implementation' },
          { label: 'Period', value: '2026' },
          {
            label: 'Status',
            value:
              'First piece; demonstration model; simulated data throughout; not calibrated; AGPL-3.0-only',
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
              A model of an LNG cargo under way: heat leaks into the tank, a closed ledger
              tracks what the boil-off becomes, and the cargo’s value is a decision made
              with only the information available when it is made. The first piece is a
              voyage; a project timescale — long-term contracts and shared capacity — is
              meant to compose on the same core.
            </>
          }
          why={
            <>
              An LNG carrier arrives with less cargo than it loaded, and a ship at sea can
              still be redirected. Both facts carry value, and neither is a number to read
              off a spreadsheet. In the reference case — 4.0 billion moles of lean LNG,
              about 70,000 tonnes, on a three-day leg at $9/GJ with a ±$3/GJ destination
              spread — the model values the cargo at $45.1M with its destination choices
              and $33.9M committed to the best single hub. The $11.2M difference is the
              value of being able to choose after the price is revealed. Boil-off runs at
              about 0.11% per day, and its cost is measured as the change it makes to the
              best achievable value, not as a fuel bill per tonne lost. Keeping the
              physics, the clock and the information boundary explicit is what lets a
              contract or a project later attach to the same account instead of a second
              one.
            </>
          }
          combination={
            <>
              Azoth’s Peng-Robinson properties and equilibrium + a fixed-tick Rust voyage
              with a closed energy ledger + decision valuation under hidden prices + a
              simulated cargo desk that keeps commercial authority and advisory valuation
              in separate processes.
            </>
          }
        />
      </TitleBlock>

      <MethodRefrain />

      <Section number="1" title="The difference" id="justin-difference">
        <ComparisonTable
          variant="contrast"
          caption="Table 1. A cargo value as arithmetic, and as a voyage with decisions."
          subtitle="What the model keeps that a static calculation discards."
          columns={CONTRAST_COLUMNS}
          rows={CONTRAST_ROWS}
          note={CONTRAST_NOTE}
        />
      </Section>

      <Section number="2" title="The model" id="justin-model">
        <div className="prose">
          <p>
            A cargo is four components — methane, ethane, propane and nitrogen — held as a
            saturated liquid at a pressure. Azoth supplies the Peng-Robinson equation of
            state (the pressure–volume–temperature relation for the mixture) and the
            equilibrium calculation; the core, pinned to one Azoth revision, composes them
            into a ship and a voyage. One quirk is recorded rather than hidden: the pinned
            Azoth bubble-temperature solver refuses methane-rich mixtures at these
            pressures, so the core inverts Azoth’s bubble-pressure calculation to find the
            temperature. The physics is Azoth’s; the root find is the only addition.
          </p>
          <p>
            On each tick of a leg, heat{' '}
            <code>UA (T_sea − T_cargo) dt</code> enters the tank, where <code>UA</code> is
            the tank’s overall heat-transfer conductance. The core asks Azoth for the new
            saturated equilibrium and removes the vapour that forms in one of four ways:
            burned in the main engines up to their demand; burned to power the reliquefier,
            the plant that condenses boil-off back to liquid; reliquefied and returned to
            the tank; or vented. The heat the reliquefier rejects is computed from the
            enthalpies — each stream’s heat content at constant pressure — rather than
            assumed. The ledger records heat in, vapour
            generated, each disposition, bought fuel energy, enthalpy in and out, and heat
            rejected, and it closes in material, species and energy.
          </p>
          <p>
            The voyage session owns the cargo, clock, position, choices and what is known.
            Time advances in fixed ticks, and a decision stops the clock until an action is
            chosen. The market path that will be revealed is stored apart from the belief
            the operator holds: changing the hidden outcome changes neither the valuation
            nor the chosen action before it is revealed. At a non-hub arrival the branch
            resolves and a decision opens. The demonstration has one reveal and two
            outcomes.
          </p>
          <p>
            A value is the best result obtainable from the actions available with what is
            known at each decision. At a hub the cargo is sold at that node’s price;
            elsewhere the operator picks a next location and a gas-handling policy before
            the next node’s prices are known. The session reports flexible value, the
            value committed to each reachable hub, and the difference. Option value is the
            full flexible value minus the best single-hub commitment — destination
            flexibility, not every option a real contract might carry — and it is zero
            once the branch is revealed. A position part-way through a leg is valued
            without changing the clock: the committed leg is finished and the choices that
            remain are optimised from arrival.
          </p>
          <p>
            Boil-off has no separate price. The session reports a replacement-value
            counterfactual: restore the material that was aboard at departure, value that
            cargo and the current cargo under the same information and remaining choices,
            and report the difference. It is the value of the material no longer aboard,
            not an additive cost forecast, and it is zero when nothing was lost.
          </p>
        </div>
        <ul className="prose">
          <li>
            <strong>Operations know no prices.</strong> They turn a cargo state and
            operating settings into the next state and a physical ledger.
          </li>
          <li>
            <strong>Voyage owns time, position, permitted choices and information.</strong>{' '}
            It advances in fixed ticks and stops at decisions.
          </li>
          <li>
            <strong>Valuation does not calculate vapour, heat or composition.</strong> It
            chooses among operations against a market description.
          </li>
          <li>
            <strong>Bindings contain no business logic.</strong> The WebAssembly and Python
            bindings transfer documents, commands and snapshots.
          </li>
          <li>
            <strong>The desk renders snapshots; it does not move the ship.</strong> The
            deterministic commercial authority owns bids, instructions, reservations,
            agreements, contracts and limits; only an effective diversion asks the physical
            engine to change course.
          </li>
        </ul>
      </Section>

      <Section number="3" title="The cargo desk" id="justin-desk">
        <div className="prose">
          <p>
            The demonstration at{' '}
            <a href={justin.demo} target="_blank" rel="noopener noreferrer">
              patrickmockridge.github.io/lng-justin-model
            </a>{' '}
            opens on a map of 26 simulated LNG carriers moving along validated sea routes,
            including Suez and Panama transits. Routes are checked against the same Natural
            Earth land polygons the map draws, and the page loads no remote map tiles:
            land, routes, the MapLibre library and the compiled WebAssembly core are served
            from the site. Pausing the simulation bar freezes the market and the ships
            together; deadlines, bid validity, agreement timing and diversion acceptance
            move only when simulation time moves.
          </p>
          <p>
            The work queue lists expiring firm bids, diversion deadlines, unresolved
            instructions and agreements awaiting documentary confirmation, ordered by
            simulation deadline. The cargo market keeps clearly labelled indicative
            reference observations separate from firm, versioned bids. A cargo workspace
            shows a bid’s buyer, destination, price unit and basis, quantity basis,
            delivery terms, conditions, total contract value, validity and status, beside
            diversion rights with eligible destinations, charges, deadlines and operational
            acceptance. Reviewing a sale or diversion opens a sheet showing the exact
            instrument version, authoritative terms, limits and what submission does.
            Submission produces an instruction status, not a success message; agreement,
            commitment and documentary confirmation appear only when snapshots record them.
            The trade book shows risk limits over reservations and commitments, cargo
            commitment states, agreements, confirmed contracts with obligations, and the
            commercial audit trail.
          </p>
          <p>
            Commerce and physics are kept apart. A deterministic commercial authority in
            the simulation worker owns bids, instructions, reservations, agreements,
            contracts and limits. Advisory valuations come from a separate worker that
            calls the Rust core through WebAssembly, using only the accepted snapshot’s
            physical state, the feed’s diversion terms and a versioned assumption set; it
            never writes a bid, limit, route or instruction. The simulated buyers are
            generated from the scenario seed and cargo facts, and never read the desk’s
            valuation or indicative quote. When the connection is stale, amounts are masked
            and new actions are blocked without pretending that a bid expired or an
            agreement was cancelled.
          </p>
          <p>
            Everything commercial in the demo is simulated: positions, cargo records,
            bids, quotes, diversion terms, terminal responses, routes and prices. The demo
            uses one explicitly labelled delivered-ex-ship whole-cargo sale template. A
            live feed would supply the same snapshot interface, and the core would not know
            which source supplied the market.
          </p>
        </div>
      </Section>

      <Section number="4" title="Provenance" id="justin-provenance">
        <div className="prose">
          <p>
            Physics and chemistry come from Azoth, pinned to one revision; the core
            composes the equilibrium and property calculations and does not copy
            correlations from it. The Rust physical and valuation core, the voyage session,
            the WebAssembly and Python bindings, the simulator, the commercial authority
            and the cargo desk are this project’s work.
          </p>
          <p>
            The reference voyage is a constructed case, not a vessel fixture, a cargo
            certificate or a market observation. Its inputs are chosen to be internally
            plausible and to put daily boil-off near 0.1%: 4.0 billion moles (about 70,000
            tonnes) of 0.92 methane, 0.05 ethane, 0.02 propane and 0.01 nitrogen at
            120 kPa; tank UA 3,000 W/K, propulsion 15 MW, reliquefaction 100 mol/s at
            23 kJ/mol and 0.4 efficiency, sea at 288 K, a three-day leg; forward price
            $9/GJ, spread ±$3/GJ, fuel $10/GJ, discount factor 0.9997 per leg. None of it is
            fitted to a named ship, terminal or trade.
          </p>
          <p>
            Land outlines in the demonstration come from Natural Earth (public domain). The
            code is AGPL-3.0-only; the pinned Azoth revision is AGPL-3.0-or-later, and
            version 3 is the licence combined here.
          </p>
        </div>
      </Section>

      <Section number="5" title="Evidence" id="justin-evidence">
        <EvidenceTable
          rows={justinEvidence}
          caption="Justin model evidence"
          note="Sources: repository README, model and provenance documents, and the test suites. All demonstration data is simulated; the reference case is constructed, not observed."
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
            Not calibrated to a ship, a terminal or a cargo specification. The reference
            inputs are constructed to be plausible, not fitted.
          </li>
          <li>
            Four components, Peng-Robinson through Azoth, and a saturated-liquid tank with
            no vapour heel or pressure dynamics. Reliquefaction is a black box with fixed
            work per mole and efficiency; every leg has the same fixed duration; the
            demonstration has one reveal and two outcomes.
          </li>
          <li>
            The market is an explicit scenario outside the model’s actions and is not
            checked for no-arbitrage; the pricing weight is an input, not a forecast.
          </li>
          <li>
            The fleet is entirely simulated: 26 carriers, positions, cargo records, quotes,
            firm bids, diversion terms, instructions, agreements, contracts and routes. No
            real AIS, cargo, contract or market feed is connected.
          </li>
          <li>
            Sea legs are drawn for display and are not navigation data. Canal transits
            follow committed channels and dated Suez and Panama rule snapshots; booking,
            queues, tolls, weather, currents and navigation safety are not modelled.
          </li>
          <li>
            The commercial demo has one sale template and simulated terminal acceptance.
            No cash, payment, credit, margin, settlement, invoicing or profit and loss; no
            buyer-side offers, partial cargoes, counteroffers, amendments or derivatives.
            Risk limits are checked against reservations and commitments, not model value.
          </li>
          <li>
            The project timescale is not built yet: contracts, capacity sharing,
            third-party volume, CAPEX, financing and tax are later work.
          </li>
          <li>
            Nothing here is a trading recommendation or a project valuation, and
            AGPL-3.0-only has commercial implications for proprietary integration.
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
