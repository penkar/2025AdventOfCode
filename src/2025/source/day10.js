import power from 'power-set';

const parseInputPart1 = (input) => {
  const powerSetTool1 = (arr) => {
    // Start with an array containing only the empty set
    return arr
      .reduce(
        (acc, element) => {
          // For each element, create new subsets by combining it with existing subsets
          const newSubsets = acc.map((subset) => [...subset, element]);
          // Merge the new subsets with the existing ones
          return acc.concat(newSubsets);
        },
        [[]],
      )
      .map((numberSet) => {
        const newSet = new Set();
        numberSet
          .flat()
          .sort()
          .forEach((item) => {
            if (newSet.has(item)) {
              newSet.delete(item);
            } else {
              newSet.add(item);
            }
          });

        return {
          array: [...newSet],
          len: numberSet.length,
        };
      })
      .sort((a, b) => a.len - b.len);
  };

  return input.split('\n').map((line) => {
    const patternMatch = line
      .match(/^\[(.*?)\]/)[1]
      .split('')
      .map((ch) => (ch === '#' ? true : false));
    const groupsMatches = [...line.matchAll(/\((.*?)\)/g)].map((match) =>
      match[1].split(',').map(Number),
    );
    const countsMatch = line.match(/\{(.*?)\}/);

    return {
      pattern: patternMatch,
      groups: powerSetTool1(groupsMatches, {}),
      counts: countsMatch[1].split(',').map(Number),
    };
  });
};

export const factoryPart1 = (input) => {
  const patterns = parseInputPart1(input);

  let count = 0;
  patterns.forEach(({ pattern, groups, counts }, i) => {
    let min = Infinity;
    let p = [...pattern];

    for (let i = 0; i < groups.length; i++) {
      const { array, len } = groups[i];
      let tempP = [...p];
      array.forEach((pos) => {
        tempP[pos] = !tempP[pos];
      });
      if (tempP.every((v) => v === false)) {
        min = len;
        break;
      }
    }
    count += min;
  });

  return count;
};

const parseInputPart2 = (input) => {
  // const powerSetTool2 = (arr) => {
  //   // Start with an array containing only the empty set
  //   return arr
  //     .reduce(
  //       (acc, element) => {
  //         // For each element, create new subsets by combining it with existing subsets
  //         const newSubsets = acc.map((subset) => [...subset, element]);
  //         // Merge the new subsets with the existing ones
  //         return acc.concat(newSubsets);
  //       },
  //       [[]]
  //     )
  //     .map((numberSet) => ({
  //       array: numberSet.flat(),
  //       len: numberSet.length,
  //     }))
  //     .sort((a, b) => a.len - b.len);
  // };

  return input.split('\n').map((line) => {
    const patternMatch = line
      .match(/^\[(.*?)\]/)[1]
      .split('')
      .map((ch) => (ch === '#' ? true : false));
    const groupsMatches = [...line.matchAll(/\((.*?)\)/g)].map((match) =>
      match[1].split(',').map(Number),
    );
    const countsMatch = line.match(/\{(.*?)\}/);

    return {
      pattern: patternMatch,
      powerset: groupsMatches,
      counts: countsMatch[1].split(',').map(Number),
    };
  });
};

export const factoryPart2 = (input) => {
  const patterns = parseInputPart2(input);

  let count = 0;
  patterns.forEach(({ powerset, counts }, i) => {
    let min = Infinity;
    const tempP = [...counts];

    function anyNegative(arr) {
      return arr.some((v) => v < 0);
    }

    function isAllZero(arr) {
      return arr.every((v) => v === 0);
    }

    function subtractArrays(switches, positions) {
      console.log({ i: 316, switches, positions });

      const newArray = [...switches];
      positions.forEach((pos) => {
        newArray[pos] -= 1;
      });
      return newArray;
    }

    function arraySubtract(count, countArray) {
      if (count >= min) {
        return min;
      }

      for (let i = 0; i < powerset.length; i++) {
        const positions = powerset[i];
        const newArray = subtractArrays(countArray, positions);

        if (isAllZero(newArray)) {
          console.log(316, count + 1, newArray);
          min = Math.min(min, count + 1);
          return;
        } else if (anyNegative(newArray)) {
          return;
        } else if (min <= count + 1) {
          return;
        } else {
          console.log(325, count + 1);
          arraySubtract(count + 1, newArray);
        }
      }

      return count;
    }

    count += arraySubtract(0, tempP);
  });

  return count;
};
