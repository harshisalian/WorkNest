import React from 'react'
import { FiSearch } from 'react-icons/fi'

const ManageUsers = () => {
  const members = [
    { name: 'Asha Patel', email: 'asha@worknest.com', role: 'Designer' },
    { name: 'Marcus Lee', email: 'marcus@worknest.com', role: 'Developer' },
    { name: 'Julia Roberts', email: 'julia@worknest.com', role: 'Project Lead' },
  ];

  return (
    <div className="space-y-6">
      <div className="rounded-4xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-slate-950">Team Members</h1>
            <p className="mt-2 text-sm text-slate-500">Manage your active team and member roles in one place.</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-3 rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3">
              <FiSearch className="text-slate-500" />
              <input
                type="search"
                placeholder="Search members"
                className="w-full border-none bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {members.map((member) => (
          <div key={member.email} className="rounded-4xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-lg font-semibold text-slate-950">{member.name}</p>
                <p className="mt-1 text-sm text-slate-500">{member.email}</p>
              </div>
              <span className="inline-flex rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-700">
                {member.role}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ManageUsers