// Each project's own type, self-hosted by next/font. Fetched only when a panel uses it.
import { Cormorant_Garamond, Geist, Geist_Mono, IBM_Plex_Sans, Inter, Jost, Nunito, Source_Sans_3 } from "next/font/google";

export const sourceSans = Source_Sans_3({ subsets: ["latin"], weight: ["400", "600", "700"], preload: false });
export const plex = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "600", "700"], preload: false });
export const inter = Inter({ subsets: ["latin"], weight: ["400", "600", "700"], preload: false });
export const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600"], preload: false });
export const jost = Jost({ subsets: ["latin"], weight: ["400", "500"], preload: false });
export const nunito = Nunito({ subsets: ["latin"], weight: ["400", "700", "800"], preload: false });
export const geist = Geist({ subsets: ["latin"], weight: ["500", "600", "700", "900"], preload: false });
export const geistMono = Geist_Mono({ subsets: ["latin"], weight: ["600"], preload: false });
