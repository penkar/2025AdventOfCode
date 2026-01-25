import {
  sampleInputDay11,
  sampleInput2Day11,
  inputDay11,
} from './inputs/day11.js';

function parse(input) {
  return Object.fromEntries(
    input.split('\n').map((line) => {
      let [name, rest] = line.split(': ');
      return [name, rest.split(' ')];
    }),
  );
}

function memoize(fn) {
  let memo = {};
  return (...x) => {
    let s = JSON.stringify(x);
    return (memo[s] = memo[s] ?? fn(...x));
  };
}

const solve = memoize((devices, curr, dac = true, fft = true) => {
  if (curr === 'out') return dac && fft ? 1 : 0;
  return devices[curr].reduce(
    (sum, next) =>
      sum + solve(devices, next, dac || curr === 'dac', fft || curr === 'fft'),
    0,
  );
});

const reactor = (input, startNode) => {
  let total = 0;
  const reactions = parse(input);

  const reachedGoal = {};
  const visited = {};

  function dfs(node) {
    if (node === 'out') {
      total += 1;
      return 1;
    } else if (visited[node]) {
      return reachedGoal[node];
    } else {
      let ttl = 0;
      visited[node] = true;
      reactions[node].forEach((n) => {
        ttl += dfs(n);
      });
      reachedGoal[node] = ttl;
      return ttl;
    }
  }

  dfs(startNode);

  return {
    total,
    reachedGoal: reachedGoal[startNode],
  };
};

// Part 1 answer 599.
console.log('Part 1:', reactor(sampleInputDay11, 'you')); // 5
console.log('Part 1:', reactor(sampleInput2Day11, 'you')); // 599
console.log('Part 1:', solve(parse(inputDay11), 'you', true, true)); // 599

const reactor2 = (input) => solve(parse(input), 'svr', false, false);
console.log(reactor2(input)); // 393474305030400
