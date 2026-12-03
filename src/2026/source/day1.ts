import type { Data2026Part1 } from '../types';

type Entry = [string, number];

const getEdge = (input: Entry[], part1: boolean = true) => {
  return (part1 ? input.slice(-3) : input.slice(0, 3)).map(([key]) =>
    Number(key),
  );
};

export const dustyShed = (input: Data2026Part1, part1: boolean = true) => {
  const count: Record<number, number> = {};
  for (const num of input) {
    count[num] = (count[num] || 0) + 1;
  }
  return getEdge(
    Object.entries(count).sort(([_, a], [__, b]) => a - b),
    part1,
  ).reduce((a, b) => a * b, 1);
};
