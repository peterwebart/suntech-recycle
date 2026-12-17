/**
 * Environmental impact reporting (brief 1 §8).
 *
 * The old homepage showed "— tCO₂e avoided" next to invented figures because
 * there was no data or method behind it. This module replaces that with:
 *   1. a record format for processed weight by material category and period,
 *   2. a documented calculation (US EPA WARM v16 electronics factors),
 *   3. a publishing gate: nothing is displayed until real records exist, the
 *      method is approved by Suntech and `publish` is switched on.
 * Figures are always labelled as estimates unless independently verified.
 */
import type { L } from "@/content/types";

/** WARM material types for electronics (EPA WARM v16, Electronics chapter, Dec 2023). */
export type WarmCategory =
  | "desktop-cpus"
  | "portable-devices"
  | "flat-panel-displays"
  | "crt-displays"
  | "peripherals"
  | "hard-copy-devices"
  | "mixed-electronics";

/**
 * Net emissions, metric tonnes CO₂e per SHORT ton of material, from EPA WARM
 * Version 16 (December 2023), Electronics chapter, Exhibit 1-5. Negative
 * values are net reductions. Source document:
 * https://www.epa.gov/system/files/documents/2023-12/warm_electronics_v16_dec.pdf
 */
export const WARM_V16: Record<WarmCategory, { recycling: number; landfilling: number }> = {
  "desktop-cpus": { recycling: -1.49, landfilling: 0.02 },
  "portable-devices": { recycling: -1.06, landfilling: 0.02 },
  "flat-panel-displays": { recycling: -0.99, landfilling: 0.02 },
  "crt-displays": { recycling: -0.57, landfilling: 0.02 },
  peripherals: { recycling: -0.36, landfilling: 0.02 },
  "hard-copy-devices": { recycling: -0.56, landfilling: 0.02 },
  "mixed-electronics": { recycling: -0.9, landfilling: 0.02 },
};

const KG_PER_SHORT_TON = 907.18474;

export type ImpactRecord = {
  id: string;
  periodStart: string; // ISO date
  periodEnd: string; // ISO date
  category: WarmCategory;
  /** Net weight processed for recycling, from receiving / scale records. */
  weightKg: number;
  /** Where the weight comes from (e.g. "Scale tickets, Q1 2027"). */
  source: string;
};

/** Add records here once Suntech supplies weights by category and period. */
export const IMPACT_RECORDS: ImpactRecord[] = [];

export const IMPACT_CONFIG: {
  publish: boolean;
  /** Who at Suntech approved the method and the data before publishing. */
  approvedBy: string | null;
  /** Fill in only if an independent party verified the figure. */
  verification: { body: string; date: string; reference: string } | null;
} = {
  publish: false,
  approvedBy: null,
  verification: null,
};

/** Avoided emissions vs. landfilling, in metric tonnes CO₂e. */
export function avoidedEmissions(records: ImpactRecord[]): number {
  return records.reduce((sum, r) => {
    const f = WARM_V16[r.category];
    const shortTons = r.weightKg / KG_PER_SHORT_TON;
    return sum + (f.landfilling - f.recycling) * shortTons;
  }, 0);
}

export type PublishableImpact = {
  tonnesCO2e: number;
  periodStart: string;
  periodEnd: string;
  verified: boolean;
  verification: { body: string; date: string; reference: string } | null;
};

/** Returns null (component hidden) unless every publishing condition is met. */
export function getPublishableImpact(): PublishableImpact | null {
  if (!IMPACT_CONFIG.publish || !IMPACT_CONFIG.approvedBy || IMPACT_RECORDS.length === 0) return null;
  const starts = IMPACT_RECORDS.map((r) => r.periodStart).sort();
  const ends = IMPACT_RECORDS.map((r) => r.periodEnd).sort();
  return {
    tonnesCO2e: avoidedEmissions(IMPACT_RECORDS),
    periodStart: starts[0],
    periodEnd: ends[ends.length - 1],
    verified: IMPACT_CONFIG.verification !== null,
    verification: IMPACT_CONFIG.verification,
  };
}

export const IMPACT_METHODOLOGY: L<string[]> = {
  en: [
    "Avoided emissions are estimated with the US Environmental Protection Agency’s Waste Reduction Model (WARM), version 16 (December 2023), using its emission factors for electronics.",
    "For each material category, the estimate compares recycling with landfilling as the baseline, using the weight Suntech processed during the reporting period according to its receiving records.",
    "WARM was developed for the United States, so results are indicative for Canadian operations. Figures are labelled as estimates unless an independent party has verified them.",
  ],
  fr: [
    "Les émissions évitées sont estimées à l’aide du Waste Reduction Model (WARM) de l’Environmental Protection Agency des États-Unis, version 16 (décembre 2023), selon ses facteurs d’émission pour l’électronique.",
    "Pour chaque catégorie de matières, l’estimation compare le recyclage à l’enfouissement comme scénario de référence, selon le poids traité par Suntech pendant la période visée d’après ses registres de réception.",
    "Le modèle WARM a été conçu pour les États-Unis : les résultats sont indicatifs pour des activités au Canada. Les chiffres sont présentés comme des estimations, sauf s’ils ont été vérifiés par une partie indépendante.",
  ],
};
