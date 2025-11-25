import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import CareersPage from './pages/careers/CareersPage'
import JobDetails from './pages/JobDetails/JobDetails'
import CandidateForm from './pages/CandidateForm'


export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/careers" replace />} />
      <Route path="/careers" element={<CareersPage />} />
      <Route path="/careers/:slug" element={<JobDetails />} />
      <Route path='/CandidateForm' element={<CandidateForm/>}/>
    </Routes>
  )
}