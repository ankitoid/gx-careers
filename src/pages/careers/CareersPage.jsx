import React, { useEffect, useState } from 'react'
import JobCard from './JobCard'
// import JobFilters from './JobFilters'
import logo from "../../assets/logo-gx.png"
const API_URL = 'http://3.85.242.139:8003/api/create_job/public/jobs/'


function cleanHTML(html) {
  if (!html) return "";

  // Remove background colors
  html = html.replace(/background-color:\s*[^;"]+;?/gi, "");

  // Remove inline text colors
  html = html.replace(/color:\s*[^;"]+;?/gi, "");

  // Remove font size
  html = html.replace(/font-size:\s*[^;"]+;?/gi, "");

  return html;
}

export default function CareersPage() {
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [query, setQuery] = useState('')
  const [activeOnly, setActiveOnly] = useState(false)

  const [category, setCategory] = useState("All")
  const [categories, setCategories] = useState([])

  // Add this new state at top
  const [page, setPage] = useState(1);
  const PAGE_SIZE = 20;

  // Auto reset to page 1 whenever filters change
  useEffect(() => {
    setPage(1);
  }, [query, activeOnly, category]);




  useEffect(() => {
    let cancelled = false

    async function load() {
      setLoading(true)
      try {
        const res = await fetch(API_URL)
        if (!res.ok) throw new Error('Failed to fetch')

        const json = await res.json()
        const arr = json?.results?.data ?? []

        arr.sort((a, b) => new Date(b.created_at) - new Date(a.created_at))

        if (!cancelled) {
          setJobs(arr)

          const extracted = [
            ...new Set(
              arr.flatMap(job =>
                [
                  job.teams_detail?.name,
                  job.employments_types_detail?.name
                ].filter(Boolean)
              )
            )
          ]

          setCategories(extracted)
        }
      } catch (err) {
        if (!cancelled) setError(err.message)
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    load()
    return () => (cancelled = true)
  }, [])

  const filtered = jobs.filter(j => {
    if (activeOnly && !j.is_active) return false

    if (category !== "All") {
      const match =
        j.teams_detail?.name === category ||
        j.employments_types_detail?.name === category

      if (!match) return false
    }

    if (!query) return true

    const q = query.toLowerCase()
    return (
      j.title?.toLowerCase().includes(q) ||
      j.job_id?.toLowerCase().includes(q) ||
      (j.skills_details || [])
        .map(s => s.name.toLowerCase())
        .join(" ")
        .includes(q)
    )
  })

  const paginatedJobs = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);

  return (
    <div
      className="
       min-h-screen bg-gradient-to-r from-emerald-50 via-white to-emerald-50 p-6 text-sm
        
      "
    >
      <div className="max-w-6xl mx-auto p-6">

        {/* Page card wrapper */}
        <div
          className="
            bg-white/10 
            backdrop-blur-xl 
            border border-white/20 
            rounded-3xl 
            shadow-2xl 
            p-8
          "
        >

          {/* Header */}
          <div className="mb-10 flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-semibold text-gray-700 drop-shadow">
                Open Positions
              </h1>
              <p className="text-gray-600 mt-1">
                Find the role that matches your talent and ambition.
              </p>
            </div>

            <img
              src={logo}
              alt="careers"
              className="hidden sm:block h-20 object-contain opacity-90"
            />
          </div>

          <div className="mt-6 space-y-6">
            {loading && <div className="py-8 text-center">Loading...</div>}
            {error && <div className="py-4 text-red-600">{error}</div>}

            {!loading && !error && paginatedJobs.length === 0 && (
              <div className="py-8 text-center text-slate-600">No jobs found</div>
            )}

            {paginatedJobs.map(job => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>

          {/* Pagination */}
          <div className="mt-10 flex items-center justify-center gap-4">
            <button
              disabled={page === 1}
              onClick={() => setPage(p => p - 1)}
              className={`
      px-4 py-2 rounded-lg border transition
      ${page === 1 ? "opacity-40 cursor-not-allowed" : "bg-gray-700 hover:bg-slate-800"}
    `}
            >
              ← Previous
            </button>

            <span className="text-white font-medium">
              Page {page} of {totalPages}
            </span>

            <button
              disabled={page === totalPages}
              onClick={() => setPage(p => p + 1)}
              className={`
      px-4 py-2 rounded-lg border transition
      ${page === totalPages ? "opacity-40 cursor-not-allowed" : "bg-gray-700  hover:bg-slate-800"}
    `}
            >
              Next →
            </button>
          </div>


        </div>
      </div>
    </div>
  )
}
