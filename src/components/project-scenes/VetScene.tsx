import frame from "./scenes.module.css";
import { nunito } from "./fonts";
import s from "./VetScene.module.css";

const PINS = [
  { place: s.pinOne, color: "#4fb0d3", offset: 0 },
  { place: s.pinTwo, color: "#2563eb", offset: 1.2 },
  { place: s.pinThree, color: "#d94141", offset: 2.1 },
];

const PAWS = [
  { left: "90.6%", top: "43%", size: 44, offset: 0 },
  { left: "87.5%", top: "7%", size: 44, offset: 1 },
  { left: "88.7%", top: "85.7%", size: 58, offset: 2 },
];

export default function VetScene() {
  return (
    <div className={`${s.bg} ${nunito.className}`}>
      <svg className={s.roads} viewBox="0 0 640 560" preserveAspectRatio="xMidYMin slice" fill="none" stroke="#fff" strokeWidth="16">
        <path d="M-200 90 C160 60 260 170 840 110" />
        <path d="M120 -10 C150 110 90 200 130 310" />
        <path d="M470 -10 C420 90 520 200 480 310" />
        <path d="M-200 230 C200 260 400 200 840 250" />
      </svg>
      {PAWS.map(p => (
        <svg key={p.offset} className={s.paw} style={{ left: p.left, top: p.top, width: p.size, height: p.size, animationDelay: `-${p.offset}s` }} viewBox="0 0 40 40" fill="#2563eb">
          <ellipse cx="20" cy="28" rx="10" ry="8" />
          <circle cx="7" cy="18" r="4.5" />
          <circle cx="15" cy="9" r="4.5" />
          <circle cx="26" cy="9" r="4.5" />
          <circle cx="34" cy="18" r="4.5" />
        </svg>
      ))}

      <div className={frame.stage}>
        {PINS.map(p => (
          <svg key={p.color} className={`${s.pin} ${p.place}`} style={{ animationDelay: `-${p.offset}s` }} viewBox="0 0 40 52">
            <path d="M20 50C8 34 3 27 3 19a17 17 0 0 1 34 0c0 8-5 15-17 31z" fill={p.color} />
            <circle cx="20" cy="19" r="7" fill="#fff" />
          </svg>
        ))}
        <div className={s.title}>Find your vet</div>

        <div className={`${s.card} ${s.clinic}`}>
          <div className={s.avatar}>+</div>
          <div>
            <div className={s.clinicName}>Sample vet clinic</div>
            <div className={s.muted}>General practice · Nearby</div>
          </div>
        </div>

        <div className={`${s.card} ${s.times}`}>
          <div className={s.timesTitle}>Pick a time</div>
          <div className={s.slots}>
            <div className={s.slot}>10:00</div>
            <div className={`${s.slot} ${s.picked}`}>11:30</div>
            <div className={s.slot}>2:00</div>
            <div className={s.slot}>4:30</div>
          </div>
        </div>

        <div className={s.booked}>✓ Appointment booked</div>
      </div>
    </div>
  );
}
