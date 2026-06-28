import React from "react";

function StatsPanel({ isCompareMode, algorithm }) {
  return (
    <div
      className={`w-full mx-auto mt-2 mb-6 grid grid-cols-1 gap-8 px-4 ${isCompareMode ? "max-w-[95%] lg:grid-cols-2" : "max-w-2xl"}`}
    >
      {/* Dijkstra Analytics Card (Shows if in compare mode, OR if selected in single mode) */}
      {(isCompareMode || algorithm === "dijkstra") && (
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-4 shadow-lg">
          <div className="flex justify-between items-center mb-3 border-b border-slate-700 pb-2">
            <h3 className="text-xl font-bold text-white">
              Dijkstra's Algorithm
            </h3>
            <span className="text-xs font-mono bg-slate-700 text-slate-300 px-2 py-1 rounded">
              O(V + E log V)
            </span>
          </div>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="bg-slate-900 rounded-lg p-2">
              <p className="text-xs text-slate-400 mb-1 uppercase tracking-wider">
                Nodes
              </p>
              <p
                id="dijkstra-visited-count"
                className="text-2xl font-mono text-blue-400"
              >
                --
              </p>
            </div>
            <div className="bg-slate-900 rounded-lg p-2">
              <p className="text-xs text-slate-400 mb-1 uppercase tracking-wider">
                Path
              </p>
              <p
                id="dijkstra-path-count"
                className="text-2xl font-mono text-yellow-400"
              >
                --
              </p>
            </div>
            <div className="bg-slate-900 rounded-lg p-2">
              <p className="text-xs text-slate-400 mb-1 uppercase tracking-wider">
                Time
              </p>
              <p
                id="dijkstra-time"
                className="text-lg font-mono text-emerald-400 mt-1"
              >
                --
              </p>
            </div>
          </div>
        </div>
      )}

      {/* A* Analytics Card (Shows if in compare mode, OR if selected in single mode) */}
      {(isCompareMode || algorithm === "astar") && (
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-4 shadow-lg">
          <div className="flex justify-between items-center mb-3 border-b border-slate-700 pb-2">
            <h3 className="text-xl font-bold text-white">A* Search</h3>
            <span className="text-xs font-mono bg-slate-700 text-slate-300 px-2 py-1 rounded">
              O(E) Heuristic
            </span>
          </div>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="bg-slate-900 rounded-lg p-2">
              <p className="text-xs text-slate-400 mb-1 uppercase tracking-wider">
                Nodes
              </p>
              <p
                id="astar-visited-count"
                className="text-2xl font-mono text-blue-400"
              >
                --
              </p>
            </div>
            <div className="bg-slate-900 rounded-lg p-2">
              <p className="text-xs text-slate-400 mb-1 uppercase tracking-wider">
                Path
              </p>
              <p
                id="astar-path-count"
                className="text-2xl font-mono text-yellow-400"
              >
                --
              </p>
            </div>
            <div className="bg-slate-900 rounded-lg p-2">
              <p className="text-xs text-slate-400 mb-1 uppercase tracking-wider">
                Time
              </p>
              <p
                id="astar-time"
                className="text-lg font-mono text-emerald-400 mt-1"
              >
                --
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default StatsPanel;
