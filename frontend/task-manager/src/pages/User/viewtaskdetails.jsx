import React from 'react'
import { useNavigate } from 'react-router-dom'
import { FiArrowLeft } from 'react-icons/fi'

const ViewTaskDetails = () => {
  const navigate = useNavigate()

  return (
    <div className="space-y-6">
      <div className="rounded-4xl border border-slate-200 bg-white p-8 shadow-sm">
        <button
          type="button"
          onClick={() => navigate('/user/mytasks')}
          className="inline-flex items-center gap-2 rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
        >
          <FiArrowLeft />
          Back to My Tasks
        </button>
      </div>

      <div className="rounded-4xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-semibold text-slate-950">Task Details</h1>
        <p className="mt-3 text-sm text-slate-500">
          Review the details, status, and timeline for this task. Adjust the priority or assignee as needed.
        </p>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl bg-slate-50 p-6">
            <p className="text-sm font-semibold text-slate-500">Title</p>
            <p className="mt-2 text-lg font-semibold text-slate-950">Design Homepage</p>
          </div>
          <div className="rounded-3xl bg-slate-50 p-6">
            <p className="text-sm font-semibold text-slate-500">Status</p>
            <p className="mt-2 inline-flex rounded-full bg-amber-100 px-3 py-2 text-sm font-semibold text-amber-700">In Progress</p>
          </div>
          <div className="rounded-3xl bg-slate-50 p-6">
            <p className="text-sm font-semibold text-slate-500">Assignee</p>
            <p className="mt-2 text-lg font-semibold text-slate-950">Asha Patel</p>
          </div>
          <div className="rounded-3xl bg-slate-50 p-6">
            <p className="text-sm font-semibold text-slate-500">Due Date</p>
            <p className="mt-2 text-lg font-semibold text-slate-950">16th April 2026</p>
          </div>
        </div>

        <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-6">
          <p className="text-sm font-semibold text-slate-500">Description</p>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            Create a clean and modern homepage layout using Tailwind CSS. Ensure the design is responsive and user-friendly, and keep a strong focus on performance and accessibility.
          </p>
        </div>
      </div>
    </div>
  )
}

export default ViewTaskDetails