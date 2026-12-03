const path = 'roygbv';

export const ff = (input: string) => {
  let count = 0;
  let idx = 0,
    idx2 = 0;
  for (let i = 0; i < input.length; i++) {
    const char = input[i];
    idx2 = path.indexOf(char);
    if (idx2 <= idx) {
      count = (1 + Math.floor(count / path.length)) * path.length + idx2;
    } else {
      count += idx2 - idx;
    }
    idx = idx2;
  }
  return count;
};

export const ff2 = (input: string) => {
  let count = 0;
  let present = new Set();
  for (let i = 0; i < input.length; i++) {
    const char = input[i];
    if (present.has(char)) {
      count += 6;
    } else {
      present.add(char);
    }
  }

  let org = '';
  for (const char of 'roygbv') {
    if (present.has(char)) {
      org += char;
      present.delete(char);
      break;
    }
  }

  const path2 = path + path;

  while (present.size > 0) {
    const char = org[org.length - 1];

    const idx = path2.indexOf(char);
    for (let i = idx + 5; i >= 0; i--) {
      const nextChar = path2[i];
      if (present.has(nextChar)) {
        org += nextChar;
        present.delete(nextChar);
        break;
      }
    }
  }

  return count + ff(org);
};
