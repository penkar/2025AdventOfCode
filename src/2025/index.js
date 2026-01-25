export * from './day1.js';
export * from './day2.js';
export * from './day3.js';
export * from './day4.js';
// export * from './day5.js';
// export * from './day6.js';
// export * from './day7.js';
// export * from './day8.js';
// export * from './day9.js';
// export * from './day10.js';
// export * from './day11.js';
// export * from './day12.js';

import * as day12025 from './day1.js';
import * as day1Data from './inputs/day1.js';
import * as day22025 from './day2.js';
import * as day2Data from './inputs/day2.js';
import * as day32025 from './day3.js';
import * as day3Data from './inputs/day3.js';
import * as day42025 from './day4.js';
import * as day4Data from './inputs/day4.js';

console.log('--- Day 1: Secret Entrance ---');

const resultsFor2025 = [
  [
    'Day1 - Part 1 Sample',
    day12025.secretEntrance(day1Data.sampleData2025Day1),
  ],
  [
    'Day1 - Part 1 Actual',
    day12025.secretEntrance(day1Data.actualData2025Day1),
  ],
  [
    'Day1 - Part 2 Sample',
    day12025.secretEntrancePart2(day1Data.sampleData2025Day1),
  ],
  [
    'Day1 - Part 2 Actual',
    day12025.secretEntrancePart2(day1Data.actualData2025Day1),
  ],
  [
    'Day2 - Part 1 Sample',
    day22025.giftShop(day2Data.sampleInputDay2),
    1227775554,
  ],
  ['Day2 - Part 1 Actual', day22025.giftShop(day2Data.inputDay2), 37314786486],
  [
    'Day2 - Part 2 Sample',
    day22025.giftShop2(day2Data.sampleInputDay2),
    4174379265,
  ],
  ['Day2 - Part 2 Actual', day22025.giftShop2(day2Data.inputDay2), 47477053982],
  [
    'Day3 - Part 1 Sample',
    day32025.lobbyRefactored(day3Data.sampleInputDay3, 2),
  ],
  ['Day3 - Part 1 Actual', day32025.lobbyRefactored(day3Data.inputDay3, 2)],
  ['Day3 - Part 2 Sample', day32025.lobbyRefactored(day3Data.sampleInputDay3)],
  ['Day3 - Part 2 Actual', day32025.lobbyRefactored(day3Data.inputDay3)],
  [
    'Day4 - Part 1 Sample',
    day42025.printingDepartment(day4Data.sampleInputDay4),
  ],
  ['Day4 - Part 1 Actual', day42025.printingDepartment(day4Data.inputDay4)],
  [
    'Day4 - Part 2 Sample',
    day42025.printingDepartment2(day4Data.sampleInputDay4),
  ],
  ['Day4 - Part 2 Actual', day42025.printingDepartment2(day4Data.inputDay4)],
];

console.table(resultsFor2025);
