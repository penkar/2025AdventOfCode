export const laboratories = (input) => {
  const lines = input.split('\n').map((line) => line.split(''));
  let splits = 0;

  for (let row = 0; row < lines.length; row++) {
    for (let col = 0; col < lines[row].length - 1; col++) {
      let curr = lines[row][col];
      if (curr === 'S') {
        if (lines[row + 1][col] === '.') {
          lines[row + 1][col] = '|';
        }
      } else if (curr === '.' && lines[row - 1]?.[col] === '|') {
        lines[row][col] = '|';
      } else if (curr === '^' && lines[row - 1][col] === '|') {
        splits++;
        if (lines[row]?.[col - 1] === '.') {
          lines[row][col - 1] = '|';
        }
        if (lines?.[row][col + 1] === '.') {
          lines[row][col + 1] = '|';
        }
      }
    }
  }

  return splits;
};

export const laboratories2 = (input) => {
  const lines = input.split('\n').map((line) => line.split(''));
  let splits = 0;

  for (let row = 0; row < lines.length; row++) {
    for (let col = 0; col < lines[row].length; col++) {
      let curr = lines[row][col];
      if (curr === 'S') {
        if (lines[row + 1][col] === '.') {
          lines[row + 1][col] = 1;
        }
      } else if (curr === '.') {
        lines[row][col] = lines[row - 1]?.[col] || '.';
      } else if (curr === '^') {
        let n = parseInt(lines[row - 1][col]) || 0;
        let l = parseInt(lines[row][col - 1]) || 0;
        let r = parseInt(lines[row - 1][col + 1]) || 0;
        lines[row][col - 1] = n + l;
        lines[row][col + 1] = n + r;
      }
    }
  }

  const total = lines[lines.length - 1].reduce((acc, val) => {
    return acc + (parseInt(val) || 0);
  }, 0);

  return total;
};
