import * as data from './inputs';
import { dustyShed, ff, ff2 } from './source';

const results = [
  // [`Day 1.1 sample: `, dustyShed(data.sampleData2026Part1), 186276],
  // [`Day 1.1 actual: `, dustyShed(data.actualData2026Part1), 558775350],
  // [`Day 1.2 sample: `, dustyShed(data.sampleData2026Part1, false), 193050],
  // [`Day 1.2 actual: `, dustyShed(data.actualData2026Part1, false), 85599756],
  // [`Day 2.11 sample: `, ff('obbvb'), 16],
  // [`Day 2.12 sample: `, ff('roygbv'), 11],
  // [`Day 2.13 sample: `, ff('vbgyor'), 30],
  // [`Day 2.14 sample: `, ff('vvvvvv'), 35],
  // [`Day 2.10 actual: `, ff(data.actualData2026Part2), 3714],
  [`Day 2.21 sample: `, ff2('rybryb'), 32],
  [`Day 2.22 sample: `, ff2('vrvbvg'), 33],
  [`Day 2.23 sample: `, ff2('groovyyoyo'), 55],
  [`Day 2.24 sample: `, ff2('roygbvroygbvroygbv'), 103],
  [`Day 2.20 actual: `, ff2(data.actualData2026Part2), 6097],
];

console.table(results);
