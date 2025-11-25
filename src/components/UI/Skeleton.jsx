import React from "react";

export default function Skeleton() {
  return (
    <div className="animate-pulse bg-white p-6 rounded-2xl border shadow-sm mb-4">
      <div className="h-5 w-40 bg-slate-200 rounded mb-3" />
      <div className="h-3 w-64 bg-slate-200 rounded mb-4" />

      <div className="flex gap-3 mb-4">
        <div className="h-6 w-20 bg-slate-200 rounded-full" />
        <div className="h-6 w-24 bg-slate-200 rounded-full" />
      </div>

      <div className="h-4 w-16 bg-slate-200 rounded" />
    </div>
  );
}
