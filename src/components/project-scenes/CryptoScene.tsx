import frame from "./scenes.module.css";
import { inter } from "./fonts";
import { RAIN } from "./data";
import s from "./CryptoScene.module.css";

// Fictional sample record, for illustration only.
const FIELDS = [
  ["Pet", "Biscuit (sample)", "9fA2c7e1b04d8aa3"],
  ["Owner", "Alex Example", "b73e0c19d5f2a6"],
  ["Service", "Vaccination", "4d8c1fa07be29c5"],
  ["Card", "**** 0000", "e2a95b6c30d71f84"],
];

export default function CryptoScene() {
  return (
    <div className={`${s.bg} ${inter.className}`}>
      {RAIN.map(([x, offset, glyphs]) => (
        <div key={x} className={s.rain} style={{ left: `${(x / 6.4).toFixed(2)}%`, animationDelay: `-${offset}s` }}>
          {/* twice, so the column has no gap while it falls */}
          {glyphs + glyphs}
        </div>
      ))}

      <div className={frame.stage}>
        <div className={s.card}>
          <div className={s.cardTitle}>Appointment record</div>
          <div className={s.cardNote}>Sample data</div>
          {FIELDS.map(([label, plain, cipher]) => (
            <div key={label} className={s.field}>
              <div className={s.label}>{label}</div>
              <div className={s.value}>
                <div className={s.plain}>{plain}</div>
                <div className={s.cipher}>{cipher}</div>
              </div>
            </div>
          ))}
        </div>

        <div className={s.badge}>
          <div className={s.ring} />
          <div className={s.disc} />
          <svg className={s.lock} viewBox="0 0 90 110">
            <path className={s.shackle} d="M24 56 V34 a21 21 0 0 1 42 0 V56" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" />
            <rect x="12" y="52" width="66" height="50" rx="9" fill="#fff" />
            <circle cx="45" cy="74" r="7" fill="#2563eb" />
            <rect x="42" y="74" width="6" height="16" fill="#2563eb" />
          </svg>
        </div>

        <div className={s.algo}>
          <div className={s.algoName}>AES / RSA</div>
          <div className={s.algoNote}>Encrypted records</div>
        </div>
      </div>
    </div>
  );
}
