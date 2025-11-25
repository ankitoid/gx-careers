import React, { useEffect, useState } from "react";
import { useParams, useLocation, Link } from "react-router-dom";
import { HiOutlineClock, HiOutlineHome, HiOutlineBriefcase } from "react-icons/hi";

const API_URL = "http://3.85.242.139:8003/api/create_job/public/jobs/";

function cleanHTML(html) {
  if (!html) return "";

  html = html.replace(/background-color:\s*[^;"]+;?/gi, "");
  html = html.replace(/color:\s*[^;"]+;?/gi, "");
  html = html.replace(/font-size:\s*[^;"]+;?/gi, "");

  return html;
}

export default function JobDetails() {
  const { slug } = useParams();
  const location = useLocation();

  const [job, setJob] = useState(location.state?.job ?? null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (job) return;

    async function load() {
      setLoading(true);
      const res = await fetch(API_URL);
      const json = await res.json();
      const arr = json?.results?.data ?? [];

      const match = arr.find(
        (j) => (j.job_id || String(j.id)) === decodeURIComponent(slug)
      );

      setJob(match);
      setLoading(false);
    }

    load();
  }, [slug, job]);

  if (loading || !job) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-700 text-lg bg-gradient-to-r from-emerald-50 via-white to-emerald-50">
        Loading job…
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-r from-emerald-50 via-white to-emerald-50 p-6 text-sm">

      <div className="
        max-w-4xl mx-auto
        bg-white
        border border-gray-200
        rounded-3xl
        shadow-xl
        p-10
        animate-[fadeInUp_0.45s_ease-out_forwards]
      ">
        
        {/* HERO */}
        <div className="mb-10 text-center">
          <h1 className="text-4xl md:text-5xl font-semibold text-gray-800">
            {job.title}
          </h1>
          <p className="text-gray-500 mt-3 text-sm">
            {job.job_id} • {job.teams_detail?.name}
          </p>
        </div>

        {/* INFO GRID */}
        <div className="grid sm:grid-cols-2 gap-6 mb-12">
          
          {/* Experience */}
          <div className="bg-white border border-gray-200 p-6 rounded-2xl shadow flex gap-4 items-center">
            <HiOutlineBriefcase className="text-2xl text-gray-700" />
            <div>
              <div className="text-xs text-gray-500">Experience</div>
              <div className="font-medium text-gray-800 text-lg">
                {job.Experience_required || "-"}
              </div>
            </div>
          </div>

          {/* Employment */}
          <div className="bg-white border border-gray-200 p-6 rounded-2xl shadow flex gap-4 items-center">
            <HiOutlineClock className="text-2xl text-gray-700" />
            <div>
              <div className="text-xs text-gray-500">Employment Type</div>
              <div className="font-medium text-gray-800 text-lg">
                {job.employments_types_detail?.name || "-"}
              </div>
            </div>
          </div>

          {/* Work Mode */}
          <div className="bg-white border border-gray-200 p-6 rounded-2xl shadow flex gap-4 items-center">
            <HiOutlineHome className="text-2xl text-gray-700" />
            <div>
              <div className="text-xs text-gray-500">Work Mode</div>
              <div className="font-medium text-gray-800 text-lg">
                {job.work_mode || "-"}
              </div>
            </div>
          </div>

          {/* Salary */}
          <div className="bg-white border border-gray-200 p-6 rounded-2xl shadow flex gap-4 items-center">
            <span className="text-2xl">💰</span>
            <div>
              <div className="text-xs text-gray-500">Salary</div>
              <div className="font-medium text-gray-800 text-lg">
                {job.Salary_range || "-"}
              </div>
            </div>
          </div>

        </div>

        {/* DESCRIPTION */}
        <div className="prose max-w-none p-6 bg-white text-gray-700">
          <div
            className="text-gray-700 text-sm leading-relaxed"
            dangerouslySetInnerHTML={{
              __html: cleanHTML(job.Description),
            }}
          />
        </div>

        {/* ACTION BUTTONS */}
        <div className="mt-10 flex flex-col sm:flex-row gap-4">
          <a
            href="/CandidateForm"
            className="
              px-6 py-3 
              bg-emerald-600 text-white 
              rounded-lg font-semibold 
              shadow hover:bg-emerald-700 
              transition w-full sm:w-auto text-center
            "
          >
            Apply Now
          </a>

          <Link
            to="/careers"
            className="
              px-6 py-3 
              bg-gray-100 text-gray-700 
              border border-gray-300 
              rounded-lg 
              hover:bg-gray-200 
              transition 
              w-full sm:w-auto text-center
            "
          >
            ← Back to Careers
          </Link>
        </div>

      </div>
    </div>
  );
}
