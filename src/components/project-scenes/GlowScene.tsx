import Image from "next/image";
import frame from "./scenes.module.css";
import { cormorant, jost } from "./fonts";
import s from "./GlowScene.module.css";

// Product photos from the GlowAura storefront.
const PRODUCTS = [
  { name: "Cleanser", file: "cleanser", place: s.left },
  { name: "Serum", file: "serum", place: s.middle },
  { name: "Moisturizer", file: "moisturizer", place: s.right },
];

const src = (file: string) => `/images/projects/glowaura/${file}.webp`;

export default function GlowScene() {
  return (
    <div className={`${s.bg} ${jost.className}`}>
      <div className={frame.stage}>
        <div className={`${s.brand} ${cormorant.className}`}>GLOW<span>AURA</span></div>
        <svg className={s.bag} viewBox="0 0 44 44" fill="none" stroke="#30261d" strokeWidth="2">
          <path d="M8 14h28l-2 26H10z" />
          <path d="M15 18v-6a7 7 0 0 1 14 0v6" />
        </svg>
        <div className={s.badge}>1</div>
        <div className={`${s.headline} ${cormorant.className}`}>Your everyday glow ritual</div>
        <div className={`${s.chip} ${s.chipOne}`}>Cleansers</div>
        <div className={`${s.chip} ${s.chipTwo} ${s.selected}`}>Serums</div>
        <div className={`${s.chip} ${s.chipThree}`}>Moisturizers</div>

        {PRODUCTS.map((p, i) => (
          <div key={p.name}>
            <div className={`${s.card} ${p.place}`} style={{ animationDelay: `-${i * 2}s` }}>
              <Image src={src(p.file)} alt="" fill unoptimized sizes="180px" style={{ animationDelay: `-${i * 3}s` }} />
            </div>
            <div className={`${s.name} ${p.place}`}>{p.name}</div>
          </div>
        ))}

        <Image className={s.fly} src={src("serum")} alt="" width={150} height={150} unoptimized />
      </div>
    </div>
  );
}
