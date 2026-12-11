export const sectionsConfig = {
  // Layout
  header: true,
  footer: true,

  // Home – /
  homeHero: true,
  homeProductSpotlight: true,
  homeFeatures: true,
  homeVerticals: true,
  homeEssence: true,

  // About – /about
  aboutHero: true,
  aboutStory: true,
  aboutCollaborations: true,
  aboutFounded: true,

  // Products – /products
  productsHeader: true,
  productsAppShowcase: true,
  productsConsumerTools: false,
  productsProfessionalTools: true,
  productsAiAgents: false,
  productsWellnessLifestyle: true,

  // Solutions – /solutions
  solutionsHeader: true,
  solutionsGrid: true,

  // Vision – /vision
  visionStatement: true,
  visionValues: true,
  visionImpact: true,
  visionClosing: true,

  // Verticals – /software, /wellness, /impact
  softwareContent: true,
  wellnessContent: true,
  impactContent: true,
} as const;

export type SectionsConfig = typeof sectionsConfig;
