import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FiDownload, FiCheckCircle, FiArrowRight } from 'react-icons/fi'

const MyTask = () => {
  const navigate = useNavigate();

  const defaultTasks = [
    {
      title: 'Design Homepage',
      description: 'Create a clean and modern homepage layout using Tailwind CSS. Ensure the design is responsive and user-friendly.',
      status: 'In Progress',
      priority: 'High Priority',
      startDate: '10th April 2026',
      dueDate: '16th April 2026',
      done: '2 / 5',
      avatars: ['https://i.pravatar.cc/40?img=32', 'https://i.pravatar.cc/40?img=47', 'https://i.pravatar.cc/40?img=56'],
    },
    {
      title: 'Write Blog Post',
      description: 'Write an informative blog post about React performance optimization. Cover techniques like memoization, lazy loading, and code splitting.',
      status: 'In Progress',
      priority: 'Medium Priority',
      startDate: '12th April 2026',
      dueDate: '18th April 2026',
      done: '2 / 5',
      avatars: ['https://i.pravatar.cc/40?img=40', 'https://i.pravatar.cc/40?img=12', 'https://i.pravatar.cc/40?img=20'],
    },
    {
      title: 'API Integration for Dashboard',
      description: 'Implement API integration for the user dashboard. Ensure data fetching is efficient and includes proper error handling.',
      status: 'Pending',
      priority: 'High Priority',
      startDate: '1st April 2026',
      dueDate: '10th April 2026',
      done: '0 / 5',
      avatars: ['https://i.pravatar.cc/40?img=21', 'https://i.pravatar.cc/40?img=34', 'https://i.pravatar.cc/40?img=16'],
    },
    {
      title: 'Product Catalog Update',
      description: 'Update the product catalog with new categories and revised listings. Ensure descriptions are concise yet informative.',
      status: 'Pending',
      priority: 'Low Priority',
      startDate: '2nd April 2026',
      dueDate: '12th April 2026',
      done: '0 / 5',
      avatars: ['https://i.pravatar.cc/40?img=14', 'https://i.pravatar.cc/40?img=24', 'https://i.pravatar.cc/40?img=43'],
    },
    {
      title: 'Social Media Campaign',
      description: 'Develop a content plan for the upcoming product launch. Create visually appealing designs with engaging captions.',
      status: 'Pending',
      priority: 'Medium Priority',
      startDate: '4th April 2026',
      dueDate: '14th April 2026',
      done: '0 / 3',
      avatars: ['https://i.pravatar.cc/40?img=29', 'https://i.pravatar.cc/40?img=54'],
    },
    {
      title: 'Develop Authentication System',
      description: 'Implement secure authentication for the platform. Include features like user registration, login, and password reset.',
      status: 'Pending',
      priority: 'High Priority',
      startDate: '5th April 2026',
      dueDate: '15th April 2026',
      done: '0 / 5',
      avatars: ['https://i.pravatar.cc/40?img=5', 'https://i.pravatar.cc/40?img=26'],
    },
  ];

  const [tasks, setTasks] = useState([])

  useEffect(() => {
    const storedTasks = JSON.parse(localStorage.getItem('userTasks') || '[]')
    setTasks([...storedTasks, ...defaultTasks])
  }, [])

  const allCount = tasks.length
  const pendingCount = tasks.filter((task) => task.status === 'Pending').length
  const inProgressCount = tasks.filter((task) => task.status === 'In Progress').length
  const completedCount = tasks.filter((task) => task.status === 'Completed').length

  const stats = [
    { label: 'All', count: allCount, color: 'bg-blue-100 text-blue-700' },
    { label: 'Pending', count: pendingCount, color: 'bg-violet-100 text-violet-700' },
    { label: 'In Progress', count: inProgressCount, color: 'bg-sky-100 text-sky-700' },
    { label: 'Completed', count: completedCount, color: 'bg-emerald-100 text-emerald-700' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="px-6 py-8 lg:px-10">
        <div className="mb-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-4xl border border-slate-200 bg-white p-8 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">WorkNest</p>
            <h1 className="mt-4 text-3xl font-semibold text-slate-950">My Tasks</h1>
            <p className="mt-2 text-sm text-slate-500">Track all active assignments, deadlines, and priorities in one place.</p>
          </div>
          <div className="rounded-4xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm text-slate-500">Current progress</p>
                <p className="mt-1 text-2xl font-semibold text-slate-950">18 tasks</p>
              </div>
              <button
                type="button"
                onClick={() => alert('Report download started.')}
                className="inline-flex items-center gap-2 rounded-3xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
              >
                <FiDownload />
                Download Report
              </button>
            </div>
          </div>
        </div>

        <div className="mb-6 grid gap-4 sm:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-4xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-medium text-slate-500">{stat.label}</p>
                <span className={`${stat.color} inline-flex rounded-full px-3 py-1 text-xs font-semibold`}>{stat.count}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {tasks.map((task) => (
            <div key={task.title} className="rounded-4xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">{task.status}</p>
                  <h2 className="mt-3 text-xl font-semibold text-slate-950">{task.title}</h2>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{task.description}</p>
                </div>
                <span className={`rounded-3xl px-3 py-2 text-xs font-semibold ${task.priority.includes('High') ? 'bg-red-100 text-red-700' : task.priority.includes('Medium') ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'}`}>
                  {task.priority}
                </span>
              </div>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl bg-slate-50 p-4 text-sm text-slate-700">
                  <p className="font-semibold text-slate-950">Task Done</p>
                  <p className="mt-2">{task.done}</p>
                </div>
                <div className="rounded-3xl bg-slate-50 p-4 text-sm text-slate-700">
                  <p className="font-semibold text-slate-950">Start Date</p>
                  <p className="mt-2">{task.startDate}</p>
                </div>
              </div>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl bg-slate-50 p-4 text-sm text-slate-700">
                  <p className="font-semibold text-slate-950">Due Date</p>
                  <p className="mt-2">{task.dueDate}</p>
                </div>
                <div className="flex items-center justify-between rounded-3xl bg-slate-50 p-4">
                  <div className="flex -space-x-3">
                    {task.avatars.map((avatar, idx) => (
                      <img key={idx} src={avatar} alt="avatar" className="h-10 w-10 rounded-full border-2 border-white" />
                    ))}
                  </div>
                  <div className="inline-flex items-center gap-2 rounded-3xl bg-white px-3 py-2 text-slate-700 shadow-sm">
                    <FiCheckCircle className="text-slate-500" />
                    <span>{task.avatars.length}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-between rounded-4xl border border-slate-200 bg-white p-6 shadow-sm">
          <div>
            <p className="text-sm font-semibold text-slate-900">Need help?</p>
            <p className="mt-1 text-sm text-slate-500">Open a support ticket or ask your project lead.</p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/user/dashboard')}
            className="inline-flex items-center gap-2 rounded-3xl bg-slate-100 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-200"
          >
            Learn More
            <FiArrowRight />
          </button>
        </div>
      </div>
    </div>
  )
}

export default MyTask