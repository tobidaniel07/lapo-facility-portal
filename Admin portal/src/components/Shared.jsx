import React from "react";

export function KpiCard({
  title,
  value,
  subtitle,
  bar,
  fill,
  subtitleColor = "text-secondary",
  icon,
}) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm border-t-4 border-t-primary transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg">
      <div className="flex justify-between items-start mb-2">
        <h4 className="text-xs font-bold text-slate-500 tracking-wider">
          {title}
        </h4>
        {/* Renders the Lucide icon beautifully */}
        <div className="p-2 bg-slate-50 rounded-lg border border-slate-100">
          {icon}
        </div>
      </div>
      <div className="text-4xl font-bold text-slate-900 mb-4">{value}</div>
      {bar && (
        <div className="w-full bg-slate-100 h-1.5 rounded-full mb-2">
          <div
            className="bg-primary h-full rounded-full"
            style={{ width: fill }}
          ></div>
        </div>
      )}
      <p className={`text-xs font-semibold ${subtitleColor}`}>{subtitle}</p>
    </div>
  );
}

// Keeping this just in case you want to use it for quick stats on the manager pages
export function MiniKpi({ title, value, badge, sub, isAlert }) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm border-t-4 border-t-primary transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg">
      <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">
        {title}
      </h4>
      <div className="flex items-end justify-between">
        <span
          className={`text-2xl font-bold ${isAlert ? "text-red-600" : "text-slate-900"}`}
        >
          {value}
        </span>
        {badge && (
          <span className="bg-secondary/10 text-secondary text-[10px] font-bold px-2 py-0.5 rounded border border-secondary/20">
            {badge}
          </span>
        )}
        {sub && <span className="text-xs text-slate-400 italic">{sub}</span>}
      </div>
    </div>
  );
}

