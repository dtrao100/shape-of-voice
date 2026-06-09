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

export interface DesignConsideration {
  title: string;
  body: string;
}

export interface PatternVariation {
  title: string;
  body: string;
}

export interface PatternExample {
  referenceId: string;
  caption: string;
}

export interface Pattern {
  id: string;
  slug: string;
  name: string;
  category: "visualizers" | "states" | "chrome" | "trust";
  definition: string;
  description: string[];
  whenToUse: string;
  variations?: PatternVariation[];
  traits?: string[];
  designConsiderations: DesignConsideration[];
  principles: string[];
  antiPatterns?: string[];
  relatedPatternSlugs?: string[];
  examples?: PatternExample[];
  referenceIds: string[];
  explorationIds?: string[];
}

export type PhilosophyQuestionStatus = "open" | "draft" | "answered";

export interface PhilosophyQuestion {
  id: string;
  prompt: string;
  context: string;
  answer: string;
  status: PhilosophyQuestionStatus;
  shapeOfAiParallel?: string;
  relatedPatternSlugs?: string[];
}

export interface PhilosophyPhase {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  intro: string;
  questions: PhilosophyQuestion[];
}

export interface Philosophy {
  intro: string;
  phases: PhilosophyPhase[];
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
