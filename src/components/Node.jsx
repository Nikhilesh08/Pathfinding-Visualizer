import React from "react";

function Node({
  node,
  onMouseDown,
  onMouseEnter,
  onMouseUp,
  boardId,
  isCompareMode,
}) {
  const { isStart, isEnd, isWall, isTraffic } = node;

  let bgClass = "bg-slate-800 border-slate-700/30";
  if (isStart) bgClass = "bg-emerald-500";
  else if (isEnd) bgClass = "bg-rose-500";
  else if (isWall) bgClass = "bg-slate-950";
  else if (isTraffic) bgClass = "bg-amber-600";

  // DYNAMIC SIZING: Huge squares for single mode, small squares for side-by-side
  const sizeClass = isCompareMode
    ? "w-3 h-3 md:w-4 md:h-4 lg:w-5 lg:h-5"
    : "w-5 h-5 md:w-6 md:h-6 lg:w-8 lg:h-8";

  return (
    <div
      id={`${boardId}-node-${node.row}-${node.col}`}
      className={`${sizeClass} border transition-all duration-200 inline-block ${bgClass}`}
      onMouseDown={() => onMouseDown(node.row, node.col)}
      onMouseEnter={() => onMouseEnter(node.row, node.col)}
      onMouseUp={() => onMouseUp()}
    />
  );
}

export default Node;
