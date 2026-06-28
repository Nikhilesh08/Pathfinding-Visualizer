// A perfect middle ground: Fits huge on single screen, fits snug side-by-side
const TOTAL_ROWS = 20;
const TOTAL_COLS = 40;

const START_NODE_ROW = 10;
const START_NODE_COL = 5;
const END_NODE_ROW = 10;
const END_NODE_COL = 35; // Pushed the destination further out

export const createNode = (row, col) => {
  return {
    row,
    col,
    isStart: row === START_NODE_ROW && col === START_NODE_COL,
    isEnd: row === END_NODE_ROW && col === END_NODE_COL,
    isWall: false,
    isTraffic: false,
    trafficWeight: 1,
    distance: Infinity,
    isVisited: false,
    previousNode: null,
  };
};

export const getInitialGrid = () => {
  const grid = [];
  for (let row = 0; row < TOTAL_ROWS; row++) {
    const currentRow = [];
    for (let col = 0; col < TOTAL_COLS; col++) {
      currentRow.push(createNode(row, col));
    }
    grid.push(currentRow);
  }
  return grid;
};
