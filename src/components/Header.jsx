import React from "react";

function Header({
  onVisualize,
  onClearBoard,
  drawMode,
  setDrawMode,
  algorithm,
  setAlgorithm,
  isCompareMode,
  setIsCompareMode,
}) {
  return (
    <div className="w-full flex items-center justify-between px-8 py-4">
      <div className="flex-1 flex gap-2">
        <button
          onClick={() => setDrawMode("wall")}
          className={`px-4 py-2 rounded-lg font-semibold transition-all duration-200 ${
            drawMode === "wall"
              ? "bg-slate-950 text-white border-2 border-slate-500"
              : "bg-slate-800 text-slate-400 hover:bg-slate-700"
          }`}
        >
          ⬛ Walls
        </button>
        <button
          onClick={() => setDrawMode("traffic")}
          className={`px-4 py-2 rounded-lg font-semibold transition-all duration-200 ${
            drawMode === "traffic"
              ? "bg-amber-600 text-white border-2 border-amber-400 shadow-[0_0_10px_rgba(217,119,6,0.5)]"
              : "bg-slate-800 text-slate-400 hover:bg-slate-700"
          }`}
        >
          🟧 Traffic
        </button>
      </div>

      <div className="flex-1 text-center flex flex-col items-center">
        <h1 className="text-3xl font-bold text-white tracking-tight">
          Smart Logistics Simulator
        </h1>

        {/* The New Master Toggle Switch */}
        <button
          onClick={() => setIsCompareMode(!isCompareMode)}
          className={`mt-3 px-4 py-1.5 rounded-full text-sm font-bold transition-all border-2 ${
            isCompareMode
              ? "bg-indigo-600/20 text-indigo-400 border-indigo-500 shadow-[0_0_10px_rgba(79,70,229,0.4)]"
              : "bg-slate-800 text-slate-400 border-slate-600 hover:border-slate-400"
          }`}
        >
          {isCompareMode ? "⚡ Comparison Mode: ON" : "Comparison Mode: OFF"}
        </button>
      </div>

      <div className="flex-1 flex justify-end gap-4 items-center">
        {/* Only show the dropdown if we are NOT in comparison mode */}
        {!isCompareMode && (
          <select
            value={algorithm}
            onChange={(e) => setAlgorithm(e.target.value)}
            className="px-4 py-3 bg-slate-800 text-white rounded-lg border border-slate-600 outline-none cursor-pointer hover:bg-slate-700 transition-colors"
          >
            <option value="dijkstra">Dijkstra's Algorithm</option>
            <option value="astar">A* Search</option>
          </select>
        )}

        <button
          onClick={onVisualize}
          className={`px-6 py-3 font-bold rounded-lg shadow-lg transition-all duration-200 text-white ${
            isCompareMode
              ? "bg-indigo-600 hover:bg-indigo-500"
              : "bg-emerald-500 hover:bg-emerald-400"
          }`}
        >
          {isCompareMode ? "🏁 Start Race" : "Start Simulation"}
        </button>
        <button
          onClick={onClearBoard}
          className="px-6 py-3 bg-slate-700 hover:bg-slate-600 text-slate-200 font-semibold rounded-lg shadow-md transition-all border border-slate-600"
        >
          Clear Board
        </button>
      </div>
    </div>
  );
}

export default Header;
