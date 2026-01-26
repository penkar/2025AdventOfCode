/**
 * Day 3: Lobby Refactored - Extract highest digits in sequence
 * Processes input lines to calculate a grand total based on voltage length.
 * For each line, iterates through characters to find the highest digit in successive ranges,
 * building a number by selecting the maximum digit at each position while ensuring
 * enough remaining digits for subsequent selections.
 * @param {string} input - Multi-line string of digit sequences
 * @param {number} voltagelength - Number of digits to extract (default: 12)
 * @returns {number} - Sum of all extracted numbers
 */

export const lobbyRefactored = (input, voltagelength = 12) => {
  let grandTotal = 0;

  // Parse input into arrays of digits
  const lines = input
    .split('\n')
    .map((line) => line.trim().split('').map(Number));

  lines.forEach((line, index) => {
    let total = 0;
    let idx = 0;

    // Extract highest digits in sequence
    for (let i = 0; i < voltagelength; i++) {
      let highest = -1;

      // Find highest digit in remaining valid range
      for (let j = idx; j < line.length - (voltagelength - i - 1); j++) {
        let num = line[j] || -1;

        if (num > highest) {
          highest = num;
          idx = j + 1; // Move past this digit for next iteration
        }
      }

      // Build the number digit by digit
      total = total * 10 + highest;
    }

    grandTotal += total;
  });

  return grandTotal;
};
