/**
 * Her LinkedIn posts that the site photos and event rows point to.
 * Each link was opened from the short links she sent and checked on her account.
 * Where no matching post exists, a photo links to her profile instead of a guess.
 */
export const LINKEDIN_PROFILE = "https://www.linkedin.com/in/pricilla-ricapa/";

const post = (slug: string) => `https://www.linkedin.com/posts/pricilla-ricapa_${slug}/`;

export const POSTS = {
  /** TEDxBoston: Unlocking Longevity, at WHOOP, Oct 2026 (the Citgo sign photo). */
  tedxWhoop: post("when-people-say-ai-is-going-to-cure-cancer-ugcPost-7514441328597069824-7FZf"),
  /** MIT FutureFest, Oct 2026. */
  mitFutureFest: post("mitfuturefest-deeptech-spacetech-ugcPost-7512943252925218816-c24c"),
  /** GAI World, Oct 2026. */
  gaiWorld: post("gaiworld-enterpriseai-agenticai-ugcPost-7511466715579355137-E7Hr"),
  /** Wasabi community night at Fenway, Boston AI Week, Sep 2026. */
  fenway: post("bostonaiweek-wasabitechnologies-ai-ugcPost-7510492895859118080-MW-W"),
  /** NuVert summit, Boston AI Week, Sep 2026. */
  nuvert: post("sandboxes-guardrails-safeguards-ugcPost-7510058378044375040-327w"),
  /** NEMBC 2026, Newport, Sep 2026. */
  nembc: post("nembc-mortgagebanking-ai-ugcPost-7506126505765289984-pImt"),
  /** Claude Community Boston Build Night, Sep 2026. */
  ccbBuildNight: post("claude-claudecommunity-anthropic-ugcPost-7503492157295624194-tzqw"),
  /** Claude Community Boston first workshop, Harvard Coop, Sep 2026. */
  ccbFirstWorkshop: post("community-boston-keepthinking-ugcPost-7503170077664395265-b13s"),
  /** Selected for the Claude Community Program Council, Sep 2026. */
  ccbCouncil: post("council-ai-artificialintelligence-share-7503809377393414144-4sJ8"),
} as const;
