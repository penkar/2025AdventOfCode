const parser = (input) => input.split('\n');

/**
 * Day 1 - Part 1: Secret Entrance
 * Processes directional commands and counts zero crossings
 * @param {string} inputDirections - Newline-separated direction commands (L/R followed by number)
 * @returns {Array<number>} - [final position, zero hits count]
 */
export const secretEntrance = (inputDirections) => {
  const directions = parser(inputDirections);
  let startingPosition = 50;
  let zeroHits = 0;

  for (let i = 0; i < directions.length; i++) {
    // Check if currently on zero before moving
    if (startingPosition % 100 === 0) {
      zeroHits += 1;
    }

    const turn = directions[i][0];
    const steps = parseInt(directions[i].slice(1), 10);

    // Apply movement based on direction
    if (turn === 'R') {
      startingPosition += steps;
    } else {
      startingPosition -= steps;
    }
  }

  // Normalize position to 0-99 range and return results
  return [((startingPosition % 100) + 100) % 100, zeroHits];
};
// Answer - 1180

// Day 1 - Part 2

/**
 * Helper function to normalize position to 0-99 range
 * @param {number} number - Position value to normalize
 * @returns {number} - Normalized position (0-99)
 */
const shakeInput = (number) => (number + 100) % 100;

/**
 * Day 1 - Part 2: Secret Entrance (Enhanced Zero Counting)
 * Counts every time the dial passes through 0 during movement
 * @param {string} inputDirections - Newline-separated direction commands
 * @returns {Array<number>} - [final position, total zero hits]
 */
export const secretEntrancePart2 = (inputDirections) => {
  const directions = parser(inputDirections);
  let position = 50;
  let zeroHits = 0;

  for (let i = 0; i < directions.length; i++) {
    const turn = directions[i][0];
    const steps = parseInt(directions[i].slice(1), 10);

    if (turn === 'R') {
      // Move right step by step, checking for zero on each increment
      for (let inc = 0; inc < steps; inc++) {
        position += 1;
        if (position > 99) {
          position = 0; // Wrap around to 0
        }
        if (position === 0) zeroHits += 1;
      }
    } else {
      // Move left step by step, checking for zero on each decrement
      for (let dec = 0; dec < steps; dec++) {
        position -= 1;
        if (position < 0) {
          position = 99; // Wrap around to 99
        }
        if (position === 0) zeroHits += 1;
      }
    }
  }

  return [position, zeroHits];
};
