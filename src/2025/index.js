import * as data from './inputs/index.js';

import {
  day12025,
  day22025,
  day32025,
  day42025,
  day52025,
  day62025,
  day72025,
  day82025,
  day92025,
  day102025,
  day112025,
} from './source/index.js';

console.log('--- Day 1: Secret Entrance ---');

const resultsFor2025 = [
  ['Day1 - Part 1 Sample', day12025.secretEntrance(data.sampleData2025Day1)],
  ['Day1 - Part 1 Actual', day12025.secretEntrance(data.actualData2025Day1)],
  [
    'Day1 - Part 2 Sample',
    day12025.secretEntrancePart2(data.sampleData2025Day1),
  ],
  [
    'Day1 - Part 2 Actual',
    day12025.secretEntrancePart2(data.actualData2025Day1),
  ],
  ['Day2 - Part 1 Sample', day22025.giftShop(data.sampleInputDay2), 1227775554],
  ['Day2 - Part 1 Actual', day22025.giftShop(data.inputDay2), 37314786486],
  [
    'Day2 - Part 2 Sample',
    day22025.giftShop2(data.sampleInputDay2),
    4174379265,
  ],
  ['Day2 - Part 2 Actual', day22025.giftShop2(data.inputDay2), 47477053982],
  ['Day3 - Part 1 Sample', day32025.lobbyRefactored(data.sampleInputDay3, 2)],
  ['Day3 - Part 1 Actual', day32025.lobbyRefactored(data.inputDay3, 2)],
  ['Day3 - Part 2 Sample', day32025.lobbyRefactored(data.sampleInputDay3)],
  ['Day3 - Part 2 Actual', day32025.lobbyRefactored(data.inputDay3)],
  ['Day4 - Part 1 Sample', day42025.printingDepartment(data.sampleInputDay4)],
  ['Day4 - Part 1 Actual', day42025.printingDepartment(data.inputDay4)],
  ['Day4 - Part 2 Sample', day42025.printingDepartment2(data.sampleInputDay4)],
  ['Day4 - Part 2 Actual', day42025.printingDepartment2(data.inputDay4)],
  ['Day5 - Part 1 & 2 Sample', day52025.cafeteria(data.sampleDataDay5)],
  ['Day5 - Part 1 & 2Actual', day52025.cafeteria(data.actualDataDay5)],
  ['Day6 - Part 1 Sample', day62025.trashCompactor(data.sampleDataDay6)],
  ['Day6 - Part 1 Actual', day62025.trashCompactor(data.actualDataDay6)],
  ['Day6 - Part 2 Sample', day62025.trashCompactor2(data.sampleDataDay6)],
  ['Day6 - Part 2 Actual', day62025.trashCompactor2(data.actualDataDay6)],
  ['Day7 - Part 1 Sample', day72025.laboratories(data.sampleInputDay7), 21],
  ['Day7 - Part 1 Actual', day72025.laboratories(data.inputDay7), 1638],
  ['Day7 - Part 2 Sample', day72025.laboratories2(data.sampleInputDay7), 40],
  ['Day7 - Part 2 Actual', day72025.laboratories2(data.inputDay7)],
  // ['Day8 - Part 1 Sample', day82025.playground(data.sampleInputDay8), 21],
  // ['Day8 - Part 1 Actual', day82025.playground(data.inputDay8)],
  ['Day9 - Part 1 Sample', day92025.movieTheater(data.sampleInputDay9), 50],
  ['Day9 - Part 1 Actual', day92025.movieTheater(data.inputDay9), 4735222687],
  ['Day9 - Part 2 Sample', day92025.movieTheater2(data.sampleInputDay9), 230],
  ['Day9 - Part 2 Actual', day92025.movieTheater2(data.inputDay9), 1569262188],
  ['Day10 - Part 1 Sample', day102025.factoryPart1(data.sampleInputDay10), 7],
  // ['Day10 - Part 1 Actual', day102025.factoryPart1(data.inputDay10), 409],
  // [
  //   'Day10 - Part 2 Sample',
  //   day102025.factoryPart2(data.sampleInputDay10),
  //   33,
  // ],
  // ['Day10 - Part 2 Unfinished'],
  ['Day11 - Part 1 Sample', day112025.reactor(data.sampleInputDay11, 'you'), 5],
  ['Day11 - Part 1 Actual', day112025.reactor(data.inputDay11, 'you'), 599],
  ['Day11 - Part 2 Sample', day112025.reactor2(data.sampleInput2Day11), 2],
  [
    'Day11 - Part 2 Actual',
    day112025.reactor2(data.inputDay11),
    393474305030400,
  ],
];

console.table(resultsFor2025);
