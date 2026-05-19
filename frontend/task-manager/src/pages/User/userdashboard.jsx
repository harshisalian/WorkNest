import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FiBell, FiSearch, FiArrowRight } from 'react-icons/fi';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  BarChart,
  XAxis,
  YAxis,
  Bar,
} from 'recharts';

const UserDashboard = () => {
  const navigate = useNavigate();

  const stats = [
    { label: 'Total Tasks', value: 18, color: '#2563EB' },
    { label: 'Pending', value: 11, color: '#7C3AED' },
    { label: 'In Progress', value: 5, color: '#06B6D4' },
    { label: 'Completed', value: 2, color: '#22C55E' },
  ];

  const taskDistribution = [
    { name: 'Pending', value: 11 },
    { name: 'In Progress', value: 5 },
    { name: 'Completed', value: 2 },
  ];

  const priorityData = [
    { name: 'Low', value: 4 },
    { name: 'Medium', value: 6 },
    { name: 'High', value: 8 },
  ];

  const recentTasks = [
    { title: 'Review design feedback', due: 'Today', status: 'Pending' },
    { title: 'Update task timeline', due: 'Tomorrow', status: 'In Progress' },
    { title: 'Submit weekly report', due: 'Friday', status: 'Completed' },
  ];

  const colors = ['#7C3AED', '#06B6D4', '#22C55E'];

  const today = new Date();
  const dateString = `${today.toLocaleDateString('en-US', {
    weekday: 'long',
  })}, ${today.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })}`;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="px-6 py-8 lg:px-10">
        <div className="mb-8 flex flex-col gap-5 rounded-4xl border border-slate-200 bg-white p-8 shadow-sm md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
              WorkNest
            </p>
            <h1 className="mt-4 text-3xl font-semibold text-slate-950">
              Good Morning, Harshie
            </h1>
            <p className="mt-2 text-sm text-slate-500">{dateString}</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => alert('No new notifications yet.')}
              className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 transition hover:bg-slate-100"
            >
              <span className="mr-2 inline-flex items-center justify-center rounded-full bg-white p-2 text-slate-700 shadow-sm">
                <FiBell />
              </span>
              Notifications
            </button>
            <div className="flex items-center gap-3 rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3">
              <FiSearch className="text-slate-500" />
              <input
                type="search"
                placeholder="Search tasks"
                className="w-full border-none bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
              />
            </div>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-4">
          {stats.map((item) => (
            <div key={item.label} className="rounded-4xl border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-sm text-slate-500">{item.label}</p>
              <p className="mt-4 text-3xl font-semibold text-slate-950">{item.value}</p>
              <div className="mt-4 h-2 rounded-full bg-slate-100">
                <div className="h-full rounded-full" style={{ width: `${(item.value / 18) * 100}%`, backgroundColor: item.color }} />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 grid gap-6 xl:grid-cols-[1.4fr_1fr]">
          <div className="rounded-4xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold text-slate-950">Task Distribution</h2>
                <p className="mt-1 text-sm text-slate-500">Status breakdown for your current workload.</p>
              </div>
              <span className="rounded-3xl bg-slate-100 px-4 py-2 text-sm text-slate-600">This week</span>
            </div>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={taskDistribution} dataKey="value" nameKey="name" innerRadius={70} outerRadius={110} paddingAngle={4}>
                    {taskDistribution.map((entry, index) => (
                      <Cell key={entry.name} fill={colors[index % colors.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ backgroundColor: 'white', borderRadius: 16, borderColor: '#E5E7EB' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-slate-700">
              {taskDistribution.map((item, index) => (
                <div key={item.name} className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: colors[index] }} />
                  <span>{item.name}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-4xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-5">
              <h2 className="text-xl font-semibold text-slate-950">Priority Levels</h2>
              <p className="mt-1 text-sm text-slate-500">Focus on what matters most today.</p>
            </div>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={priorityData} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#475569', fontSize: 13 }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: '#475569', fontSize: 13 }} />
                  <Tooltip
                    contentStyle={{ backgroundColor: 'white', borderRadius: 16, borderColor: '#E5E7EB' }}
                  />
                  <Bar dataKey="value" radius={[16, 16, 0, 0]} fill="#F97316" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="mt-6 rounded-4xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-5 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-xl font-semibold text-slate-950">Recent Tasks</h2>
              <p className="mt-1 text-sm text-slate-500">Your latest task updates and deadlines.</p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/user/mytasks')}
              className="inline-flex items-center gap-2 rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              See All
              <FiArrowRight />
            </button>
          </div>
          <div className="space-y-4">
            {recentTasks.map((task) => (
              <div key={task.title} className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-slate-50 p-5 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="text-base font-semibold text-slate-950">{task.title}</p>
                  <p className="mt-1 text-sm text-slate-500">Due {task.due}</p>
                </div>
                <span className="inline-flex rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm">
                  {task.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
