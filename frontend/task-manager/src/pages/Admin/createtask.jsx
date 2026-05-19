import React, { useState } from 'react'

const CreateTask = () => {
  const [title, setTitle] = useState('')
  const [assignee, setAssignee] = useState('')
  const [deadline, setDeadline] = useState('')
  const [priority, setPriority] = useState('Medium')
  const [description, setDescription] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!title.trim()) {
      alert('Please enter a task title.')
      return
    }

    alert(`Task "${title}" created successfully!`)
    setTitle('')
    setAssignee('')
    setDeadline('')
    setPriority('Medium')
    setDescription('')
  }

  return (
    <div className="space-y-6">
      <div className="rounded-4xl border border-slate-200 bg-white p-8 shadow-sm">
        <div>
          <h1 className="text-2xl font-semibold text-slate-950">Create Task</h1>
          <p className="mt-2 text-sm text-slate-500">Add a new task, assign it to a team member, and set a deadline.</p>
        </div>
      </div>

      <div className="rounded-4xl border border-slate-200 bg-white p-8 shadow-sm">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <label className="space-y-2 text-sm text-slate-700">
              Task Title
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-blue-500"
                placeholder="Enter task title"
                required
              />
            </label>
            <label className="space-y-2 text-sm text-slate-700">
              Assignee
              <input
                value={assignee}
                onChange={(e) => setAssignee(e.target.value)}
                className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-blue-500"
                placeholder="Assign to user"
              />
            </label>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <label className="space-y-2 text-sm text-slate-700">
              Deadline
              <input
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                type="date"
                className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-blue-500"
              />
            </label>
            <label className="space-y-2 text-sm text-slate-700">
              Priority
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-blue-500"
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </label>
          </div>

          <label className="space-y-2 text-sm text-slate-700">
            Description
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows="5"
              className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-blue-500"
              placeholder="Describe the task details"
            />
          </label>

          <button
            type="submit"
            className="inline-flex items-center justify-center rounded-3xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Create Task
          </button>
        </form>
      </div>
    </div>
  )
}

export default CreateTask