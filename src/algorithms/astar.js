export function astar(grid, startNode, finishNode) {
  const startTime = performance.now(); // Start the high-resolution timer
  const visitedNodesInOrder = [];
  const unvisitedNodes = getAllNodes(grid);

  startNode.distance = 0;
  startNode.fScore = heuristic(startNode, finishNode);

  while (!!unvisitedNodes.length) {
    unvisitedNodes.sort((a, b) => a.fScore - b.fScore);
    const closestNode = unvisitedNodes.shift();

    if (closestNode.isWall) continue;

    if (closestNode.distance === Infinity) {
      return {
        visitedNodesInOrder,
        executionTime: performance.now() - startTime,
      };
    }

    closestNode.isVisited = true;
    visitedNodesInOrder.push(closestNode);

    if (closestNode === finishNode) {
      return {
        visitedNodesInOrder,
        executionTime: performance.now() - startTime,
      };
    }

    updateUnvisitedNeighbors(closestNode, grid, finishNode);
  }
}

function updateUnvisitedNeighbors(node, grid, finishNode) {
  const neighbors = getUnvisitedNeighbors(node, grid);
  for (const neighbor of neighbors) {
    const tentativeGScore = node.distance + neighbor.trafficWeight;

    if (tentativeGScore < neighbor.distance) {
      neighbor.previousNode = node;
      neighbor.distance = tentativeGScore;
      neighbor.fScore = tentativeGScore + heuristic(neighbor, finishNode);
    }
  }
}

function getUnvisitedNeighbors(node, grid) {
  const neighbors = [];
  const { col, row } = node;
  if (row > 0) neighbors.push(grid[row - 1][col]);
  if (row < grid.length - 1) neighbors.push(grid[row + 1][col]);
  if (col > 0) neighbors.push(grid[row][col - 1]);
  if (col < grid[0].length - 1) neighbors.push(grid[row][col + 1]);
  return neighbors.filter((neighbor) => !neighbor.isVisited);
}

function heuristic(nodeA, nodeB) {
  return Math.abs(nodeA.row - nodeB.row) + Math.abs(nodeA.col - nodeB.col);
}

function getAllNodes(grid) {
  const nodes = [];
  for (const row of grid) {
    for (const node of row) {
      node.fScore = Infinity;
      nodes.push(node);
    }
  }
  return nodes;
}
