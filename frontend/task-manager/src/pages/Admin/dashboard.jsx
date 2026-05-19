import React from "react";
import { useNavigate } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  BarChart,
  XAxis,
  YAxis,
  Tooltip,
  Bar,
} from "recharts";

const Dashboard = () => {
  const navigate = useNavigate();

  const taskDistribution = [
    { name: "Pending", value: 11 },
    { name: "In Progress", value: 5 },
    { name: "Completed", value: 2 },
  ];

  const taskPriority = [
    { name: "Low", value: 5 },
    { name: "Medium", value: 6 },
    { name: "High", value: 8 },
  ];

  const COLORS = ["#7C3AED", "#06B6D4", "#22C55E"];

  const recentTasks = [
    {
      title: "Design landing page",
      assigned: "Julia Roberts",
      status: "Pending",
      due: "25 Apr",
    },
    {
      title: "Client onboarding call",
      assigned: "Marcus Lee",
      status: "In Progress",
      due: "27 Apr",
    },
    {
      title: "Update project brief",
      assigned: "Asha Patel",
      status: "Completed",
      due: "22 Apr",
    },
  ];

  const today = new Date();
  const weekday = today.toLocaleDateString("en-US", { weekday: "long" });
  const month = today.toLocaleDateString("en-US", { month: "long" });
  const day = today.getDate();
  const year = today.getFullYear();
  const dateString = `${weekday} ${day}${getOrdinal(day)} ${month} ${year}`;

  function getOrdinal(n) {
    const s = ["th", "st", "nd", "rd"];
    const v = n % 100;
    return s[(v - 20) % 10] || s[v] || s[0];
  }

  return (
    <div className="flex flex-col gap-8">
      <div className="rounded-4xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-semibold text-slate-950">Good Morning! Harshie</h1>
            <p className="mt-2 text-sm text-slate-500">{dateString}</p>
          </div>
          <div className="grid w-full grid-cols-2 gap-3 sm:grid-cols-4 md:w-auto">
            <div className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4 text-center">
              <p className="text-sm text-slate-500">Total Tasks</p>
              <p className="mt-2 text-xl font-semibold text-slate-950">18</p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4 text-center">
              <p className="text-sm text-slate-500">Pending Tasks</p>
              <p className="mt-2 text-xl font-semibold text-slate-950">11</p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4 text-center">
              <p className="text-sm text-slate-500">In Progress</p>
              <p className="mt-2 text-xl font-semibold text-slate-950">5</p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4 text-center">
              <p className="text-sm text-slate-500">Completed Tasks</p>
              <p className="mt-2 text-xl font-semibold text-slate-950">2</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.3fr_1fr]">
        <div className="rounded-4xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold text-slate-950">Task Distribution</h2>
              <p className="mt-1 text-sm text-slate-500">Overview of task status across the team.</p>
            </div>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={taskDistribution}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={80}
                  outerRadius={120}
                  paddingAngle={3}
                >
                  {taskDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ backgroundColor: "white", borderRadius: 16, borderColor: "#E5E7EB" }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-6 flex items-center justify-center gap-4 text-sm text-slate-700">
            {taskDistribution.map((item, index) => (
              <div key={item.name} className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: COLORS[index] }} />
                <span>{item.name}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-4xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-5">
            <h2 className="text-xl font-semibold text-slate-950">Task Priority Levels</h2>
            <p className="mt-1 text-sm text-slate-500">Priority breakdown for the upcoming sprint.</p>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={taskPriority} margin={{ left: 0, right: 0, top: 10, bottom: 10 }}>
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: "#475569", fontSize: 13 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: "#475569", fontSize: 13 }} />
                <Tooltip
                  contentStyle={{ backgroundColor: "white", borderRadius: 16, borderColor: "#E5E7EB" }}
                />
                <Bar dataKey="value" radius={[16, 16, 0, 0]} fill="#F97316" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="rounded-4xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-slate-950">Recent Tasks</h2>
            <p className="mt-1 text-sm text-slate-500">Track the most recent task activity at a glance.</p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/admin/tasks')}
            className="inline-flex items-center gap-2 rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
          >
            See All
            <FiArrowRight />
          </button>
        </div>
        <div className="mt-6 space-y-4">
          {recentTasks.map((task) => (
            <div key={task.title} className="flex flex-col gap-3 rounded-3xl border border-slate-200 bg-slate-50 p-5 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-base font-semibold text-slate-950">{task.title}</p>
                <p className="mt-1 text-sm text-slate-500">Assigned to {task.assigned}</p>
              </div>
              <div className="flex flex-wrap items-center gap-3 text-sm text-slate-600">
                <span className="rounded-full bg-white px-3 py-2 text-slate-700 shadow-sm">{task.status}</span>
                <span className="rounded-full bg-white px-3 py-2 text-slate-700 shadow-sm">Due {task.due}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;;