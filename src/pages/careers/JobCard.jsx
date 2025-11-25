import React from "react";
import { Link } from "react-router-dom";
import { HiOutlineClock, HiOutlineHome } from "react-icons/hi";

export default function JobCard({ job }) {
  const slug = encodeURIComponent(job.job_id || String(job.id));

  return (
    <Link
      to={`/careers/${slug}`}
      state={{ job }}
      className="
        block
        group 
        p-6 md:p-6 
        rounded-2xl border border-slate-300  
        hover:border-slate-300 
        shadow-sm hover:shadow-lg 
        transition-all bg-gray-200 
        gap-4 cursor-pointer no-underline
        
        opacity-0 translate-y-3 
        animate-[fadeInUp_0.35s_ease-out_forwards]
      "
    >
      <div className="flex items-start justify-between gap-4">

        {/* LEFT */}
        <div className="flex-1 pr-6">
          <h3 className="text-xl font-semibold text-slate-900 group-hover:text-black transition">
            {job.title}
          </h3>

          {/* TAGS */}
          <div className="flex items-center gap-2 flex-wrap mt-2">

            {/* Remote / Work Mode */}
            {job.work_mode && (
              <span
                className="
                  inline-flex items-center gap-1.5 
                  px-3 py-1.5 
                  text-xs font-medium 
                  border border-slate-300 
                  text-slate-700 
                  bg-slate-50 
                  rounded-full 
                "
              >
                <HiOutlineHome className="text-sm" />
                {job.work_mode}
              </span>
            )}

            {/* Employment Type */}
            {job.employments_types_detail?.name && (
              <span
                className="
                  inline-flex items-center gap-1.5 
                  px-3 py-1.5 
                  text-xs font-medium 
                  border border-slate-300 
                  text-slate-700 
                  bg-slate-50 
                  rounded-full 
                "
              >
                <HiOutlineClock className="text-sm" />
                {job.employments_types_detail.name}
              </span>
            )}
          </div>
        </div>

        {/* RIGHT */}
        <div className="text-right flex flex-col justify-between items-end min-w-[100px]">

          {/* APPLY BUTTON — but this also triggers the card Link */}
          <div
            className="
              font-semibold text-slate-900 
              flex items-center gap-1 
              group-hover:text-black 
              transition 
              text-base
            "
          >
            Apply <span className="text-lg">↗</span>
          </div>

          {/* Status */}
          <div
            className={`
              mt-3 text-xs font-medium 
              ${job.is_active ? "text-emerald-600" : "text-slate-400"}
            `}
          >
            {job.is_active ? "Active" : "Closed"}
          </div>
        </div>

      </div>
    </Link>
  );
}
