import React, { useEffect, useState } from "react";
import { useParams, useLocation, Link } from "react-router-dom";
import { HiOutlineClock, HiOutlineHome, HiOutlineBriefcase } from "react-icons/hi";

const API_URL = "http://3.85.242.139:8003/api/create_job/public/jobs/";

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
            <div className="min-h-screen flex items-center justify-center text-white text-lg bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
                Loading job…
            </div>
        );
    }

    return (
        <div
            className="
      min-h-screen 
      bg-gradient-to-br 
      from-slate-900 via-slate-800 to-slate-900
      text-white
      py-16 px-4
    "
        >
            <div
                className="
        max-w-4xl mx-auto 
        bg-white/10 
        backdrop-blur-xl 
        border border-white/20 
        rounded-3xl 
        shadow-2xl 
        p-10 
        animate-[fadeInUp_0.45s_ease-out_forwards]
      "
            >
                {/* HERO */}
                <div className="mb-10 text-center">
                    <h1 className="text-4xl md:text-5xl font-semibold text-white drop-shadow-lg">
                        {job.title}
                    </h1>
                    <p className="text-slate-300 mt-3 text-sm">
                        {job.job_id} • {job.teams_detail?.name}
                    </p>
                </div>

                {/* INFO GRID */}
                <div className="grid sm:grid-cols-2 gap-6 mb-12">
                    {/* Experience */}
                    <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-2xl shadow-md flex gap-4 items-center">
                        <HiOutlineBriefcase className="text-2xl text-white" />
                        <div>
                            <div className="text-xs text-slate-300">Experience</div>
                            <div className="font-medium text-white text-lg">
                                {job.Experience_required || "-"}
                            </div>
                        </div>
                    </div>

                    {/* Employment Type */}
                    <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-2xl shadow-md flex gap-4 items-center">
                        <HiOutlineClock className="text-2xl text-white" />
                        <div>
                            <div className="text-xs text-slate-300">Employment Type</div>
                            <div className="font-medium text-white text-lg">
                                {job.employments_types_detail?.name || "-"}
                            </div>
                        </div>
                    </div>

                    {/* Work Mode */}
                    <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-2xl shadow-md flex gap-4 items-center">
                        <HiOutlineHome className="text-2xl text-white" />
                        <div>
                            <div className="text-xs text-slate-300">Work Mode</div>
                            <div className="font-medium text-white text-lg">
                                {job.work_mode || "-"}
                            </div>
                        </div>
                    </div>

                    {/* Salary */}
                    <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-2xl shadow-md flex gap-4 items-center">
                        <span className="text-2xl">💰</span>
                        <div>
                            <div className="text-xs text-slate-300">Salary</div>
                            <div className="font-medium text-white text-lg">
                                {job.Salary_range || "-"}
                            </div>
                        </div>
                    </div>
                </div>

                {/* DESCRIPTION */}
                <div className="prose max-w-none text- mb-12 p-6 bg-gray-7800 text-black rounded-lg [&_*]:!bg-transparent">
                    <div dangerouslySetInnerHTML={{ __html: job.Description }} />
                </div>




                {/* ACTION BUTTONS */}
                <div className="mt-10 flex flex-col sm:flex-row gap-4">
                    <a
                        href="/CandidateForm"
                        className="
            px-6 py-3 
            bg-white text-black 
            rounded-lg font-semibold 
            shadow-lg hover:bg-slate-100 
            transition w-full sm:w-auto text-center
          "
                    >
                        Apply Now
                    </a>

                    <Link
                        to="/careers"
                        className="
            px-6 py-3 
            bg-transparent text-white 
            border border-white/40 
            rounded-lg 
            hover:bg-white/10 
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
