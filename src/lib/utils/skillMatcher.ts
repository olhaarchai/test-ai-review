export function jaccardSimilarity(setA: string[], setB: string[]): number {
  if (setA.length === 0 && setB.length === 0) return 1;
  const a = new Set(setA.map((s) => s.toLowerCase()));
  const b = new Set(setB.map((s) => s.toLowerCase()));
  const intersection = new Set([...a].filter((x) => b.has(x)));
  const union = new Set([...a, ...b]);
  return intersection.size / union.size;
}

export function rankBySkillMatch<T extends { requiredSkills?: string[]; skills?: string[] }>(
  items: T[],
  developerSkills: string[]
): T[] {
  return [...items].sort((a, b) => {
    const skillsA = a.requiredSkills ?? a.skills ?? [];
    const skillsB = b.requiredSkills ?? b.skills ?? [];
    return jaccardSimilarity(skillsB, developerSkills) - jaccardSimilarity(skillsA, developerSkills);
  });
}
