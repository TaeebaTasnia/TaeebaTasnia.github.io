import frame from "./scenes.module.css";
import { plex } from "./fonts";
import { DOTS } from "./data";
import s from "./ChurnScene.module.css";

// Bar lengths show order only (the three strongest signals), not measured values.
const SIGNALS = ["Month-to-month contract", "Tenure under 12 months", "No tech support"];

export default function ChurnScene() {
  return (
    <div className={`${s.bg} ${plex.className}`}>
      <div className={s.axis} />
      {DOTS.map(([x, y, red, offset], i) => (
        <span
          key={i}
          className={s.dot}
          style={{
            left: `${(x / 6.4).toFixed(2)}%`,
            top: `${(y / 5.6).toFixed(2)}%`,
            background: red ? "#ff0052" : "#008bfb",
            animationDelay: `-${offset}s`,
          }}
        />
      ))}

      <div className={frame.stage}>
        <div className={s.card} />
        <div className={s.heading}>Who is about to leave?</div>
        <div className={s.sub}>Three strongest churn signals</div>

        <svg className={s.dial} viewBox="0 0 150 150">
          <circle cx="75" cy="75" r="60" fill="none" stroke="#eaeaf2" strokeWidth="14" />
          <circle className={s.arc} cx="75" cy="75" r="60" fill="none" stroke="#ff0052" strokeWidth="14" strokeLinecap="round" transform="rotate(-90 75 75)" />
          <text x="75" y="74" textAnchor="middle" fontSize="32" fontWeight="700" fill="#22232b">90%</text>
          <text x="75" y="99" textAnchor="middle" fontSize="17" fill="#55576a">recall</text>
        </svg>

        {SIGNALS.map((label, i) => (
          <div key={label} className={`${s.signal} ${s[`s${i}`]}`}>
            <div className={s.label}>{label}</div>
            <div className={s.bar} style={{ animationDelay: `${i * 0.35}s` }} />
          </div>
        ))}
      </div>
    </div>
  );
}
