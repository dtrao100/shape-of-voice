export type ReferenceCategory =
  | "visualizer"
  | "chrome"
  | "state"
  | "trust"
  | "library";

export type VisualizerFamily =
  | "orb"
  | "shader"
  | "waveform"
  | "minimal"
  | "immersive"
  | "character";

export interface Reference {
  id: string;
  name: string;
  product: string;
  platform: "web" | "ios";
  family: VisualizerFamily;
  category: ReferenceCategory;
  image: string;
  sourceUrl?: string;
  note: string;
  approved: boolean;
  tags: string[];
}

export interface Pattern {
  id: string;
  slug: string;
  name: string;
  category: "visualizers" | "states" | "chrome" | "trust";
  definition: string;
  whenToUse: string;
  principles: string[];
  antiPatterns?: string[];
  referenceIds: string[];
  explorationIds?: string[];
}

export interface Exploration {
  id: string;
  slug: string;
  name: string;
  description: string;
  href: string;
  breaksPatterns?: string[];
  status: "draft" | "live";
}
