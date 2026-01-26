/**
 * Day 4 - Part 1: Printing Department
 * Count total @ symbols removed by iteratively eliminating those with fewer than 4 @ neighbors
 * Each iteration removes exposed symbols and continues until no more can be removed
 * @param {string} input - Multi-line grid string
 * @returns {number} - Count of removed symbols
 */
export const printingDepartment = (input) => {
  const grid = input.split('\n').map((line) => line.split(''));
  let total = 0;

  /**
   * Check if a cell contains @ or x symbol
   * @param {number} row - Row index
   * @param {number} col - Column index
   * @returns {boolean} - True if cell contains @ or x
   */
  const checkCell = (row, col) => {
    if ('@x'.includes(grid?.[row]?.[col])) {
      return true;
    }
  };

  /**
   * Check if a cell has fewer than 4 @ neighbors (exposed)
   * @param {number} row - Row index
   * @param {number} col - Column index
   * @returns {boolean} - True if cell should be removed
   */
  const checkSurroundingCells = (row, col) => {
    if (grid[row][col] !== '@') return false;

    let count = 0;
    // Check all 8 surrounding cells
    if (checkCell(row - 1, col - 1)) count++;
    if (checkCell(row - 1, col)) count++;
    if (checkCell(row - 1, col + 1)) count++;
    if (checkCell(row, col - 1)) count++;
    if (checkCell(row, col + 1)) count++;
    if (checkCell(row + 1, col - 1)) count++;
    if (checkCell(row + 1, col)) count++;
    if (checkCell(row + 1, col + 1)) count++;

    return count < 4;
  };

  // Process grid and mark exposed cells for removal
  for (let row = 0; row < grid.length; row++) {
    for (let col = 0; col < grid[row].length; col++) {
      if (checkSurroundingCells(row, col)) {
        total += 1;
        grid[row][col] = 'x'; // Mark as removed
      }
    }
  }

  return total;
};

// Part 2: Count @ symbols that have fewer than 4 @ neighbors (including diagonals)
// A single pass through the grid identifies and counts exposed symbols
export const printingDepartment2 = (input) => {
  const grid = input.split('\n').map((line) => line.split(''));
  let grandTotal = 0;

  const checkCell = (row, col) => {
    if ('@x'.includes(grid?.[row]?.[col])) {
      return true;
    }
  };

  const checkSurroundingCells = (row, col) => {
    if (grid[row][col] !== '@') return false;
    let count = 0;
    if (checkCell(row - 1, col - 1)) count++;
    if (checkCell(row - 1, col)) count++;
    if (checkCell(row - 1, col + 1)) count++;
    if (checkCell(row, col - 1)) count++;
    if (checkCell(row, col + 1)) count++;
    if (checkCell(row + 1, col - 1)) count++;
    if (checkCell(row + 1, col)) count++;
    if (checkCell(row + 1, col + 1)) count++;
    return count < 4;
  };

  const iterateGrid = () => {
    let total = 0;
    for (let row = 0; row < grid.length; row++) {
      for (let col = 0; col < grid[row].length; col++) {
        if (checkSurroundingCells(row, col)) {
          grandTotal += 1;
          total += 1;
          grid[row][col] = 'x';
        }
      }
    }

    for (let row = 0; row < grid.length; row++) {
      for (let col = 0; col < grid[row].length; col++) {
        if (grid[row][col] === 'x') {
          grid[row][col] = ' ';
        }
      }
    }

    return total;
  };
  while (iterateGrid() !== 0) {}

  return grandTotal;
};
