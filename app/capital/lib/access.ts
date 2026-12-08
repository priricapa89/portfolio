/**
 * Feature flags for future tiers. This is not authentication: anything gated
 * here must also be enforced on the server once accounts exist.
 */
export type Tier = "public" | "institutional";

export const FEATURES = {
  marketOverview: { tier: "public", live: true },
  macroIndicators: { tier: "public", live: true },
  publicResearch: { tier: "public", live: true },
  publishedTheses: { tier: "public", live: true },
  advancedResearch: { tier: "institutional", live: false },
  expandedData: { tier: "institutional", live: false },
  customReports: { tier: "institutional", live: false },
  downloads: { tier: "institutional", live: false },
  briefings: { tier: "institutional", live: false },
  riskDashboards: { tier: "institutional", live: false },
} as const satisfies Record<string, { tier: Tier; live: boolean }>;

export type Feature = keyof typeof FEATURES;

export const can = (tier: Tier, feature: Feature) =>
  FEATURES[feature].live && (tier === "institutional" || FEATURES[feature].tier === "public");
