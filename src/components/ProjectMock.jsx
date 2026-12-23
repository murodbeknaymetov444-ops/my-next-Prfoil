function ZetlerMock() {
  return (
    <div className="mock mock--zetler">
      <div className="mock__frame">
        <div className="mock__bar mono">
          <span>ZETLER</span>
          <span>01 / 04</span>
        </div>
        <div className="mock__word">ZETLER</div>
        <div className="mock__sub mono">BRAND — SYSTEM</div>
        <div className="mock__rows" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className="mock__cross" aria-hidden="true" />
      </div>
      <span className="mock__scan" aria-hidden="true" />
    </div>
  )
}

function EsportsMock() {
  return (
    <div className="mock mock--esports">
      <div className="mock__frame">
        <div className="mock__bar mono">
          <span className="mock__live">
            <i aria-hidden="true" />
            LIVE
          </span>
          <span>MATCH 03</span>
        </div>

        <div className="mock__score">
          <div className="mock__team">
            <span className="mock__team-code mono">T1</span>
            <span className="mock__team-name">TEAM 01</span>
          </div>
          <div className="mock__digits">
            <span>02</span>
            <em>:</em>
            <span>01</span>
          </div>
          <div className="mock__team mock__team--right">
            <span className="mock__team-code mono">T2</span>
            <span className="mock__team-name">TEAM 02</span>
          </div>
        </div>

        <div className="mock__table" aria-hidden="true">
          {[74, 52, 86, 38].map((width, index) => (
            <div className="mock__table-row" key={index} style={{ animationDelay: `${index * 0.12}s` }}>
              <span className="mock__table-index mono">0{index + 1}</span>
              <span className="mock__table-bar" style={{ width: `${width}%` }} />
              <span className="mock__table-val mono">{width}</span>
            </div>
          ))}
        </div>
      </div>
      <span className="mock__scan" aria-hidden="true" />
    </div>
  )
}

function TelegramMock() {
  return (
    <div className="mock mock--telegram">
      <div className="mock__phone">
        <div className="mock__phone-top mono">
          <span>9:41</span>
          <span>MINI APP</span>
        </div>

        <div className="mock__bubbles" aria-hidden="true">
          <span className="mock__bubble mock__bubble--in" style={{ width: '72%' }} />
          <span className="mock__bubble mock__bubble--out" style={{ width: '54%' }} />
          <span className="mock__bubble mock__bubble--in" style={{ width: '61%' }} />
          <span className="mock__bubble mock__bubble--out" style={{ width: '44%' }} />
        </div>

        <div className="mock__input" aria-hidden="true">
          <span className="mock__input-field" />
          <span className="mock__send mono">↗</span>
        </div>
        <span className="mock__home" aria-hidden="true" />
      </div>
      <span className="mock__scan" aria-hidden="true" />
    </div>
  )
}

const MOCKS = {
  zetler: ZetlerMock,
  esports: EsportsMock,
  telegram: TelegramMock
}

export default function ProjectMock({ variant }) {
  const Mock = MOCKS[variant]
  if (!Mock) return null
  return (
    <div className="mock-stage" aria-hidden="true">
      <Mock />
    </div>
  )
}
