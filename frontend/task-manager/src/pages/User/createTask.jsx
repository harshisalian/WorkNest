import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FiCalendar, FiPlus, FiUserPlus } from 'react-icons/fi'

const CreateTask = () => {
  const navigate = useNavigate()
  const [title, setTitle] = useState('')
  const [taskDescription, setTaskDescription] = useState(
    'Develop a dynamic product catalog with filtering and sorting features. Ensure the catalog is mobile-responsive and offers seamless navigation. Focus on improving performance and minimizing page load times.'
  )
  const [priority, setPriority] = useState('Medium')
  const [startDate, setStartDate] = useState('2026-04-10')
  const [dueDate, setDueDate] = useState('2026-04-18')
  const [todoItems, setTodoItems] = useState([
    'Create Product Card',
    'Develop Category Filter UI',
    'Implement Product Search',
    'Optimize Images',
  ])
  const [newTodo, setNewTodo] = useState('')
  const [assignees, setAssignees] = useState([
    { name: 'Asha', avatar: 'https://i.pravatar.cc/40?img=32' },
    { name: 'Marcus', avatar: 'https://i.pravatar.cc/40?img=47' },
    { name: 'Julia', avatar: 'https://i.pravatar.cc/40?img=56' },
  ])
  const [attachments, setAttachments] = useState([
    { title: 'react.dev', subtitle: 'Design reference' },
    { title: 'Add File Link', subtitle: 'Paste the URL to attach docs' },
  ])

  const handleAddItem = () => {
    if (!newTodo.trim()) return
    setTodoItems((prev) => [...prev, newTodo.trim()])
    setNewTodo('')
  }

  const handleRemoveItem = (index) => {
    setTodoItems((prev) => prev.filter((_, idx) => idx !== index))
  }

  const handleCreateTask = () => {
    const newTask = {
      title: title.trim() || taskDescription.slice(0, 30) + (taskDescription.length > 30 ? '...' : ''),
      description: taskDescription,
      status: 'Pending',
      priority: `${priority} Priority`,
      startDate,
      dueDate,
      done: '0 / 5',
      avatars: assignees.map((assignee) => assignee.avatar),
    }

    const existingTasks = JSON.parse(localStorage.getItem('userTasks') || '[]')
    localStorage.setItem('userTasks', JSON.stringify([...existingTasks, newTask]))

    alert('Task created successfully!')
    setTitle('')
    setTaskDescription('')
    setPriority('Medium')
    setStartDate('2026-04-10')
    setDueDate('2026-04-18')
    setTodoItems([])
    setNewTodo('')
    navigate('/user/mytasks')
  }

  const handleAddAssignee = () => {
    alert('Add assignee action triggered')
  }

  const handleAddAttachment = () => {
    alert('Add attachment action triggered')
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="px-6 py-8 lg:px-10">
        <div className="rounded-4xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">
                WorkNest
              </p>
              <h1 className="mt-4 text-3xl font-semibold text-slate-950">Create Task</h1>
              <p className="mt-2 max-w-2xl text-sm text-slate-500">
                Develop a dynamic product catalog with filtering and sorting features. Ensure the catalog is mobile-responsive and offers seamless navigation. Focus on improving performance and minimizing page load times.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={handleAddAssignee}
                className="inline-flex items-center gap-2 rounded-3xl bg-slate-100 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-200"
              >
                <FiUserPlus />
                Assign Team
              </button>
              <button
                type="button"
                onClick={handleCreateTask}
                className="inline-flex items-center gap-2 rounded-3xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                <FiPlus />
                Add Task
              </button>
            </div>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
            <div className="space-y-6">
              <div className="rounded-4xl border border-slate-200 bg-slate-50 p-6 shadow-sm space-y-4">
                <label className="space-y-2 text-sm text-slate-700">
                  Task Title
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Enter task title"
                    className="w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-blue-500"
                  />
                </label>
                <textarea
                  rows="4"
                  placeholder="Enter task description"
                  value={taskDescription}
                  onChange={(e) => setTaskDescription(e.target.value)}
                  className="w-full resize-none rounded-3xl border border-slate-200 bg-white px-4 py-4 text-sm text-slate-900 outline-none focus:border-blue-500"
                />
              </div>

              <div className="grid gap-6 sm:grid-cols-3">
                <label className="space-y-2 text-sm text-slate-700">
                  Priority
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                    className="w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-blue-500"
                  >
                    <option>Medium</option>
                    <option>Low</option>
                    <option>High</option>
                  </select>
                </label>
                <label className="space-y-2 text-sm text-slate-700">
                  Start Date
                  <div className="relative">
                    <FiCalendar className="pointer-events-none absolute left-4 top-4 text-slate-400" />
                    <input
                      type="date"
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      className="w-full rounded-3xl border border-slate-200 bg-white px-12 py-3 text-sm text-slate-900 outline-none focus:border-blue-500"
                    />
                  </div>
                </label>
                <label className="space-y-2 text-sm text-slate-700">
                  Due Date
                  <div className="relative">
                    <FiCalendar className="pointer-events-none absolute left-4 top-4 text-slate-400" />
                    <input
                      type="date"
                      value={dueDate}
                      onChange={(e) => setDueDate(e.target.value)}
                      className="w-full rounded-3xl border border-slate-200 bg-white px-12 py-3 text-sm text-slate-900 outline-none focus:border-blue-500"
                    />
                  </div>
                </label>
              </div>

              <div className="rounded-4xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-slate-900">TODO Checklist</p>
                    <p className="mt-1 text-sm text-slate-500">Add tasks and track progress step by step.</p>
                  </div>
                  <button
                    type="button"
                    onClick={handleAddItem}
                    className="inline-flex items-center gap-2 rounded-3xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                  >
                    <FiPlus />
                    Add Item
                  </button>
                </div>

                <div className="mt-6 space-y-3">
                  {todoItems.map((item, index) => (
                    <div key={index} className="flex items-center justify-between rounded-3xl bg-slate-50 px-4 py-3">
                      <div>
                        <p className="text-sm font-semibold text-slate-950">0{index + 1}</p>
                        <p className="text-sm text-slate-600">{item}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveItem(index)}
                        className="rounded-2xl bg-slate-100 px-3 py-2 text-sm text-slate-700 transition hover:bg-slate-200"
                      >
                        Delete
                      </button>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex items-center gap-3 rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3">
                  <input
                    type="text"
                    value={newTodo}
                    onChange={(e) => setNewTodo(e.target.value)}
                    placeholder="Enter Task"
                    className="w-full border-none bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
                  />
                  <button
                    type="button"
                    onClick={handleAddItem}
                    className="rounded-3xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
                  >
                    Add
                  </button>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="rounded-4xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-semibold text-slate-900">Assign To</p>
                  <button
                    type="button"
                    onClick={handleAddAssignee}
                    className="inline-flex items-center gap-2 rounded-3xl bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-200"
                  >
                    <FiUserPlus />
                    Add
                  </button>
                </div>
                <div className="mt-4 flex items-center gap-3">
                  {assignees.map((assignee, index) => (
                    <img key={index} src={assignee.avatar} alt={assignee.name} className="h-12 w-12 rounded-full border-2 border-white shadow-sm" />
                  ))}
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-sm font-semibold text-slate-700">
                    +1
                  </div>
                </div>
              </div>

              <div className="rounded-4xl border border-slate-200 bg-white p-6 shadow-sm">
                <p className="text-sm font-semibold text-slate-900">Add Attachments</p>
                <div className="mt-4 space-y-4">
                  <div className="flex items-center justify-between rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3">
                    <div>
                      <p className="text-sm font-semibold text-slate-950">react.dev</p>
                      <p className="text-xs text-slate-500">Design reference</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => alert('Remove attachment action triggered')}
                      className="rounded-3xl bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-200"
                    >Remove</button>
                  </div>
                  <div className="flex items-center justify-between rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3">
                    <div>
                      <p className="text-sm font-semibold text-slate-950">Add File Link</p>
                      <p className="text-xs text-slate-500">Paste the URL to attach docs</p>
                    </div>
                    <button
                      type="button"
                      onClick={handleAddAttachment}
                      className="rounded-3xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
                    >
                      Add
                    </button>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCreateTask}
                className="w-full rounded-3xl bg-blue-600 px-6 py-4 text-base font-semibold text-white transition hover:bg-blue-700"
              >
                Create Task
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CreateTask