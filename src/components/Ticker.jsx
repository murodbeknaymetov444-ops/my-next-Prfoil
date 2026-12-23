function Group({ items }) {
  return (
    <div className="ticker__group">
      {items.map((item, index) => (
        <span className="ticker__item" key={`${item}-${index}`}>
          <span className="ticker__mark" />
          {item}
        </span>
      ))}
    </div>
  )
}

export default function Ticker({ items }) {
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker__track">
        <Group items={items} />
        <Group items={items} />
      </div>
    </div>
  )
}
