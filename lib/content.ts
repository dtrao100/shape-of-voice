import explorationsData from "@/content/explorations.json";
import patternsData from "@/content/patterns.json";
import referencesData from "@/content/references.json";
import type { Exploration, Pattern, Reference } from "@/lib/types";

export const references = referencesData as Reference[];
export const patterns = patternsData as Pattern[];
export const explorations = explorationsData as Exploration[];

export function getApprovedReferences() {
  return references.filter((r) => r.approved);
}

export function getReferenceById(id: string) {
  return references.find((r) => r.id === id);
}

export function getPatternBySlug(slug: string) {
  return patterns.find((p) => p.slug === slug);
}

export function getPatternsByCategory(category: Pattern["category"]) {
  return patterns.filter((p) => p.category === category);
}

export const patternCategories: {
  id: Pattern["category"];
  label: string;
  description: string;
}[] = [
  {
    id: "visualizers",
    label: "Visualizers",
    description: "How the agent looks while it listens and speaks.",
  },
  {
    id: "states",
    label: "States",
    description: "Lifecycle feedback from connect to error.",
  },
  {
    id: "chrome",
    label: "Chrome",
    description: "Controls, transcript, and session scaffolding.",
  },
  {
    id: "trust",
    label: "Trust",
    description: "Disclosure, consent, and confidence cues.",
  },
];
