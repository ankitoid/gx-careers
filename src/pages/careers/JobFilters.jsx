import React from "react";
import { FiSearch } from "react-icons/fi";

export default function JobFilters({
  query,
  setQuery,
  category,
  setCategory,
  categories,
}) {
  return (
    <div className="flex flex-col gap-6 mb-4">
      
      {/* Category Pills */}
      <div className="flex flex-wrap gap-3">
        {["All", ...categories].map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={
              `px-5 py-2 rounded-full text-sm font-medium transition 
              border backdrop-blur-sm cursor-pointer 
              
              ${
                category === c
                  ? "bg-black text-white border-black shadow-md scale-[1.03]"
                  : "bg-gray-500 text-white border-slate-300 hover:bg-gray-700 hover:shadow"
              }`
            }
          >
            {c}
          </button>
        ))}
      </div>

      {/* Search & Active Toggle */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
        
        {/* Search Input */}
        <div className="relative w-full sm:w-80">
          <FiSearch className="absolute left-3 top-3 text-slate-400 text-lg" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search roles, skills or job id..."
            className="
              w-full pl-10 pr-4 py-2 
              border rounded-lg shadow-sm 
              bg-gray-500 backdrop-blur-sm
              focus:ring-2 focus:ring-black/20
              transition
            "
          />
        </div>

        {/* Active Only Toggle */}
        {/* <label className="flex items-center gap-2 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={activeOnly}
            onChange={(e) => setActiveOnly(e.target.checked)}
            className="accent-black w-4 h-4"
          />
          <span className="text-sm text-slate-700 flex items-center gap-1">
            <HiOutlineCheckCircle className="text-base" /> Active only
          </span>
        </label> */}

      </div>
    </div>
  );
}
