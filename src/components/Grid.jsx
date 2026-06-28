import React, { useState, useEffect } from "react";
import Header from "./Header";
import Node from "./Node";
import StatsPanel from "./StatsPanel";
import { getInitialGrid } from "../utils/gridHelpers";
import { dijkstra, getNodesInShortestPathOrder } from "../algorithms/dijkstra";
import { astar } from "../algorithms/astar";

const getNewGridWithToggledState = (grid, row, col, drawMode) => {
  const newGrid = grid.slice();
  const node = newGrid[row][col];
  if (node.isStart || node.isEnd) return newGrid;
  const newNode = { ...node };

  if (drawMode === "wall") {
    newNode.isWall = !node.isWall;
    newNode.isTraffic = false;
    newNode.trafficWeight = 1;
  } else if (drawMode === "traffic") {
    newNode.isTraffic = !node.isTraffic;
    newNode.isWall = false;
    newNode.trafficWeight = newNode.isTraffic ? 5 : 1;
  }
  newGrid[row][col] = newNode;
  return newGrid;
};

const cloneGridForMath = (sourceGrid) => {
  return sourceGrid.map((row) => row.map((node) => ({ ...node })));
};

function Grid() {
  const [grid, setGrid] = useState([]);
  const [mouseIsPressed, setMouseIsPressed] = useState(false);
  const [drawMode, setDrawMode] = useState("wall");
  const [algorithm, setAlgorithm] = useState("dijkstra");
  const [isCompareMode, setIsCompareMode] = useState(false);

  // Updated to match the new 40-column helper sizes
  const START_NODE_ROW = 10;
  const START_NODE_COL = 5;
  const END_NODE_ROW = 10;
  const END_NODE_COL = 35;

  // Dynamic CSS String to keep animations matched with the actual node size
  const nodeSizeClass = isCompareMode
    ? "w-3 h-3 md:w-4 md:h-4 lg:w-5 lg:h-5"
    : "w-5 h-5 md:w-6 md:h-6 lg:w-8 lg:h-8";

  useEffect(() => setGrid(getInitialGrid()), []);

  const handleMouseDown = (row, col) => {
    setGrid(getNewGridWithToggledState(grid, row, col, drawMode));
    setMouseIsPressed(true);
  };
  const handleMouseEnter = (row, col) => {
    if (!mouseIsPressed) return;
    setGrid(getNewGridWithToggledState(grid, row, col, drawMode));
  };
  const handleMouseUp = () => setMouseIsPressed(false);

  const clearBoard = () => {
    setGrid(getInitialGrid());

    const activeBoards = isCompareMode ? ["dijkstra", "astar"] : [algorithm];
    activeBoards.forEach((boardId) => {
      const vCount = document.getElementById(`${boardId}-visited-count`);
      const pCount = document.getElementById(`${boardId}-path-count`);
      const tEl = document.getElementById(`${boardId}-time`);

      if (vCount) vCount.innerText = "--";
      if (pCount) pCount.innerText = "--";
      if (tEl) tEl.innerText = "--";

      for (let row = 0; row < grid.length; row++) {
        for (let col = 0; col < grid[0].length; col++) {
          const element = document.getElementById(
            `${boardId}-node-${row}-${col}`,
          );
          if (element) {
            let bgClass = "bg-slate-800 border-slate-700/30";
            if (grid[row][col].isWall) bgClass = "bg-slate-950";
            else if (grid[row][col].isTraffic) bgClass = "bg-amber-600";
            element.className = `${nodeSizeClass} border transition-all duration-200 inline-block ${bgClass}`;
          }
        }
      }
    });
  };

  const animateShortestPath = (nodesInShortestPathOrder, boardId) => {
    for (let i = 0; i < nodesInShortestPathOrder.length; i++) {
      setTimeout(() => {
        const node = nodesInShortestPathOrder[i];
        if (!node.isStart && !node.isEnd) {
          const el = document.getElementById(
            `${boardId}-node-${node.row}-${node.col}`,
          );
          if (el)
            el.className = `${nodeSizeClass} border inline-block bg-yellow-400 shadow-[0_0_10px_rgba(250,204,21,0.8)] scale-110 transition-all duration-200`;
        }
      }, i * 40);
    }
  };

  const animateAlgorithm = (
    visitedNodesInOrder,
    nodesInShortestPathOrder,
    boardId,
    executionTime,
  ) => {
    for (let i = 0; i <= visitedNodesInOrder.length; i++) {
      if (i === visitedNodesInOrder.length) {
        setTimeout(() => {
          animateShortestPath(nodesInShortestPathOrder, boardId);
          const timeEl = document.getElementById(`${boardId}-time`);
          const pathEl = document.getElementById(`${boardId}-path-count`);
          if (timeEl) timeEl.innerText = `${executionTime.toFixed(2)} ms`;
          if (pathEl) pathEl.innerText = nodesInShortestPathOrder.length - 1;
        }, i * 10);
        return;
      }

      setTimeout(() => {
        const node = visitedNodesInOrder[i];
        if (!node.isStart && !node.isEnd && !node.isWall) {
          const el = document.getElementById(
            `${boardId}-node-${node.row}-${node.col}`,
          );
          if (el)
            el.className = `${nodeSizeClass} border inline-block bg-blue-500/80 transition-colors duration-300 rounded-sm`;
        }
        const vCountEl = document.getElementById(`${boardId}-visited-count`);
        if (vCountEl) vCountEl.innerText = i;
      }, i * 10);
    }
  };

  const visualizeAlgorithm = () => {
    if (isCompareMode) {
      const dGrid = cloneGridForMath(grid);
      const aGrid = cloneGridForMath(grid);

      const dResult = dijkstra(
        dGrid,
        dGrid[START_NODE_ROW][START_NODE_COL],
        dGrid[END_NODE_ROW][END_NODE_COL],
      );
      const dPath = getNodesInShortestPathOrder(
        dGrid[END_NODE_ROW][END_NODE_COL],
      );

      const aResult = astar(
        aGrid,
        aGrid[START_NODE_ROW][START_NODE_COL],
        aGrid[END_NODE_ROW][END_NODE_COL],
      );
      const aPath = getNodesInShortestPathOrder(
        aGrid[END_NODE_ROW][END_NODE_COL],
      );

      animateAlgorithm(
        dResult.visitedNodesInOrder,
        dPath,
        "dijkstra",
        dResult.executionTime,
      );
      animateAlgorithm(
        aResult.visitedNodesInOrder,
        aPath,
        "astar",
        aResult.executionTime,
      );
    } else {
      const clonedGrid = cloneGridForMath(grid);
      let result;

      if (algorithm === "dijkstra") {
        result = dijkstra(
          clonedGrid,
          clonedGrid[START_NODE_ROW][START_NODE_COL],
          clonedGrid[END_NODE_ROW][END_NODE_COL],
        );
      } else {
        result = astar(
          clonedGrid,
          clonedGrid[START_NODE_ROW][START_NODE_COL],
          clonedGrid[END_NODE_ROW][END_NODE_COL],
        );
      }

      const path = getNodesInShortestPathOrder(
        clonedGrid[END_NODE_ROW][END_NODE_COL],
      );
      animateAlgorithm(
        result.visitedNodesInOrder,
        path,
        algorithm,
        result.executionTime,
      );
    }
  };

  return (
    <div className="flex flex-col items-center w-full min-h-screen bg-slate-900 pb-8">
      <Header
        onVisualize={visualizeAlgorithm}
        onClearBoard={clearBoard}
        drawMode={drawMode}
        setDrawMode={setDrawMode}
        algorithm={algorithm}
        setAlgorithm={setAlgorithm}
        isCompareMode={isCompareMode}
        setIsCompareMode={setIsCompareMode}
      />

      <StatsPanel isCompareMode={isCompareMode} algorithm={algorithm} />

      {isCompareMode ? (
        <div className="flex flex-col xl:flex-row gap-4 lg:gap-8 px-4 w-full justify-center mt-2">
          <div
            className="bg-slate-800 p-2 lg:p-3 rounded-xl shadow-2xl border border-slate-700 select-none overflow-x-auto"
            onMouseLeave={() => setMouseIsPressed(false)}
          >
            {grid.map((row, rowIdx) => (
              <div key={rowIdx} className="flex">
                {row.map((node, nodeIdx) => (
                  <Node
                    key={nodeIdx}
                    node={node}
                    boardId="dijkstra"
                    isCompareMode={isCompareMode}
                    onMouseDown={handleMouseDown}
                    onMouseEnter={handleMouseEnter}
                    onMouseUp={handleMouseUp}
                  />
                ))}
              </div>
            ))}
          </div>
          <div
            className="bg-slate-800 p-2 lg:p-3 rounded-xl shadow-2xl border border-slate-700 select-none overflow-x-auto"
            onMouseLeave={() => setMouseIsPressed(false)}
          >
            {grid.map((row, rowIdx) => (
              <div key={rowIdx} className="flex">
                {row.map((node, nodeIdx) => (
                  <Node
                    key={nodeIdx}
                    node={node}
                    boardId="astar"
                    isCompareMode={isCompareMode}
                    onMouseDown={handleMouseDown}
                    onMouseEnter={handleMouseEnter}
                    onMouseUp={handleMouseUp}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div
          className="mt-2 bg-slate-800 p-3 md:p-5 rounded-xl shadow-2xl border border-slate-700 select-none overflow-x-auto"
          onMouseLeave={() => setMouseIsPressed(false)}
        >
          {grid.map((row, rowIdx) => (
            <div key={rowIdx} className="flex">
              {row.map((node, nodeIdx) => (
                <Node
                  key={nodeIdx}
                  node={node}
                  boardId={algorithm}
                  isCompareMode={isCompareMode}
                  onMouseDown={handleMouseDown}
                  onMouseEnter={handleMouseEnter}
                  onMouseUp={handleMouseUp}
                />
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Grid;
