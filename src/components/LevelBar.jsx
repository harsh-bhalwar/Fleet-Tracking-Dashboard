export default function LevelBar({ value }) {
    const pct = Math.min(100, Math.max(0, value ?? 0));
    const color =
      pct <= 20 ? "bg-red-500" : pct <= 50 ? "bg-amber-500" : "bg-emerald-500";
  
    return (
      <div>
        <span className="text-lg font-bold text-gray-900">{pct}%</span>
        <div className="mt-1.5 h-1.5 w-full bg-gray-200 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${color}`}
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>
    );
  }
  