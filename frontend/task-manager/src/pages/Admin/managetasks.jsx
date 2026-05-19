import React from 'react'
import { useNavigate } from 'react-router-dom'
import { FiFilter, FiPlus } from 'react-icons/fi'

const ManageTasks = () => {
  const navigate = useNavigate();

  const tasks = [
    { id: 'T-101', title: 'Design homepage layout', assignee: 'Asha Patel', status: 'In Progress', due: 'May 23' },
    { id: 'T-102', title: 'Update onboarding flow', assignee: 'Marcus Lee', status: 'Pending', due: 'May 25' },
    { id: 'T-103', title: 'Fix mobile menu bug', assignee: 'Julia Roberts', status: 'Completed', due: 'May 18' },
  ];

  return (
    <div className="space-y-6">
      <div className="rounded-4xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-slate-950">Manage Tasks</h1>
            <p className="mt-2 text-sm text-slate-500">Review, filter, and update task assignments for your team.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={() => alert('Filter action is available. No filter UI implemented yet.')}
              className="inline-flex items-center gap-2 rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
            >
              <FiFilter />
              Filter
            </button>
            <button
              type="button"
              onClick={() => navigate('/admin/createtask')}
              className="inline-flex items-center gap-2 rounded-3xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              <FiPlus />
              New Task
            </button>
          </div>
        </div>
      </div>

      <div className="rounded-4xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-4 py-3 font-semibold text-slate-600">Task</th>
                <th className="px-4 py-3 font-semibold text-slate-600">Assignee</th>
                <th className="px-4 py-3 font-semibold text-slate-600">Status</th>
                <th className="px-4 py-3 font-semibold text-slate-600">Due Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {tasks.map((task) => (
                <tr key={task.id} className="hover:bg-slate-50">
                  <td className="px-4 py-4">
                    <div className="text-slate-950 font-semibold">{task.title}</div>
                    <div className="text-xs text-slate-500">{task.id}</div>
                  </td>
                  <td className="px-4 py-4 text-slate-700">{task.assignee}</td>
                  <td className="px-4 py-4">
                    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${task.status === 'Completed' ? 'bg-emerald-100 text-emerald-700' : task.status === 'Pending' ? 'bg-amber-100 text-amber-700' : 'bg-sky-100 text-sky-700'}`}>
                      {task.status}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-slate-700">{task.due}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default ManageTasks