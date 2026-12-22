import type { ComponentType } from "react";
import CopilotScene from "./CopilotScene";
import ChurnScene from "./ChurnScene";
import PrepScene from "./PrepScene";
import CryptoScene from "./CryptoScene";
import GlowScene from "./GlowScene";
import VetScene from "./VetScene";

// Keyed by project.id from lib/data.ts. Ids without a scene show the framed screenshot only.
export const SCENES: Partial<Record<string, ComponentType>> = {
  "ai-copilot-lite": CopilotScene,
  churnguard: ChurnScene,
  "adaptive-prep": PrepScene,
  cryptovet: CryptoScene,
  glowaura: GlowScene,
  vetconnect: VetScene,
};
