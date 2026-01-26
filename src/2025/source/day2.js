/**
 * Day 2: Advent of Code 2025
 * Problem: [Add problem description here]
 */

const paresInput = (input) =>
  input.split(',').map((range) => {
    const [min, max] = range.split('-').map(Number);
    return { min, max };
  });

export const giftShop = (data) => {
  const ranges = paresInput(data);
  let total = 0;

  ranges.forEach(({ min, max }) => {
    for (let i = min; i <= max; i++) {
      const strNum = i.toString();
      const len = strNum.length;
      if (len % 2 !== 0) continue; // Must have even number of digits

      const mid = len / 2;
      if (strNum.slice(0, mid) === strNum.slice(mid)) {
        total += i;
      }
    }
  });
  return total;
};

export const giftShop2 = (data) => {
  const ranges = paresInput(data);
  let total = 0;

  ranges.forEach(({ min, max }) => {
    for (let i = min; i <= max; i++) {
      let found = false;
      const strNum = i.toString();
      const len = strNum.length;

      for (let j = 1; j <= len / 2; j++) {
        if (found) continue;
        if (len % j !== 0) continue;

        const str = strNum.slice(0, j);
        const regex = new RegExp(`^(${str}){${len / j}}$`);
        const test = regex.test(strNum);

        if (test) {
          total += i;
          found = true;
        }
      }
    }
  });
  return total;
};
