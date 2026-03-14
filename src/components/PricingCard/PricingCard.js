import styles from './PricingCard.css';

export default function PricingCard({
  title,
  price,
  color,
  features = [],
  highlighted = false
}) {
  return (
    <div className={`card ${highlighted ? "highlighted" : ""}`}>
      <div className="cardHeader" style={{ background: color }}>
        <h2>{title}</h2>
        <div className="price">{price}</div>
      </div>

      <ul className="features">
        {features.map((f, i) => (
          <li key={i} className={f ? "ok" : "no"}>
            {f ? "✔ Sample Text Here" : "✖ Sample Text Here"}
          </li>
        ))}
      </ul>

      <button className="selectBtn" style={{ background: color }}>
        SELECT PACKAGE
      </button>
    </div>
  );
}
