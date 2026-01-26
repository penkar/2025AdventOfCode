/**
 * Processes cafeteria data to analyze fresh and rotten food items based on date ranges.
 *
 * The function operates in three phases:
 * 1. Part 1: Parses date range bounds (e.g., "start-end") from the input
 * 2. Part 2: Checks individual food items against the bounds to determine freshness
 * 3. Part 3: Merges overlapping date ranges and calculates total fresh items
 */
export const cafeteria = (input) => {
  const lines = input.trim().split('\n');
  let rottenTotal = 0;
  let freshFound = 0;
  let freshTotal = 0;

  const bounds = [];
  const processPart1 = (line) => {
    bounds.push(line.split('-').map(Number));
  };

  const processPart2 = (num) => {
    let isFresh = false;
    bounds.forEach(([start, end]) => {
      if (start <= num && num <= end) {
        freshFound += 1;
        isFresh = true;
      }
    });
    return isFresh;
  };

  const processPart3 = () => {
    bounds.sort((a, b) => a[0] - b[0]);
    const newBounds = [...bounds].filter(([start, end], index) => {
      let dirty = false;
      for (let i = 0; i < index; i++) {
        if (bounds[i][1] >= start) {
          bounds[i][1] = Math.max(bounds[i][1], end);
          dirty = true;
        }
      }

      if (dirty) return false;
      return [start, end];
    });

    freshTotal = newBounds.reduce((acc, [start, end]) => {
      return (acc += end - start + 1);
    }, 0);
  };

  let part1 = true;
  for (const line of lines) {
    if (line.length === 0) {
      part1 = false;
      continue;
    }

    if (part1) {
      processPart1(line);
    } else {
      const isFresh = processPart2(parseInt(line || 0));
      if (isFresh) {
        rottenTotal += 1;
      }
    }
  }
  processPart3();

  return [rottenTotal, freshFound, freshTotal];
};
