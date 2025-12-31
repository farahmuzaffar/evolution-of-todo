'use client';

import React, { useEffect, useState, useCallback, useRef } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useTasks } from '@/context/TaskContext';
import { fetchApi } from '@/lib/api';
import {
  Plus,
  Trash2,
  CheckCircle,
  Circle,
  LogOut,
  Loader2,
  Search,
  Pencil,
  X,
  Save,
} from 'lucide-react';

interface Task {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  created_at: string;
}

export default function TasksPage() {
  const { user, logout, isLoading: authLoading } = useAuth();
  const { tasks, total, isLoading: tasksLoading, fetchTasks } = useTasks();

  // 🚨 IMPORTANT: prevents chatbot refresh from being overwritten
  const skipNextFetchRef = useRef(false);

  // create
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskDesc, setNewTaskDesc] = useState('');

  // edit
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDesc, setEditDesc] = useState('');

  // filters
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'all' | 'completed' | 'pending'>('all');

  const triggerFetch = useCallback(async () => {
    // 🔥 KEY FIX
    if (skipNextFetchRef.current) {
      skipNextFetchRef.current = false;
      return;
    }

    const params: { q?: string; completed?: boolean } = { q: search };
    if (filter === 'completed') params.completed = true;
    if (filter === 'pending') params.completed = false;

    await fetchTasks(params);
  }, [search, filter, fetchTasks]);

  useEffect(() => {
    if (authLoading || !user) return;
    // Ensure any stale skip flag from hot-reload is cleared before fetching
    skipNextFetchRef.current = false;
    triggerFetch();
  }, [authLoading, user, triggerFetch]);

  /* ---------------- CREATE ---------------- */
  const handleCreateTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    const response = await fetchApi('/tasks', {
      method: 'POST',
      body: JSON.stringify({
        title: newTaskTitle,
        description: newTaskDesc || undefined,
      }),
    });

    if (response.ok) {
      setNewTaskTitle('');
      setNewTaskDesc('');
      triggerFetch();
    }
  };

  /* ---------------- UPDATE ---------------- */
  const handleSaveEdit = async (id: string) => {
    const response = await fetchApi(`/tasks/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({
        title: editTitle,
        description: editDesc,
      }),
    });

    if (response.ok) {
      setEditingId(null);
      triggerFetch();
    }
  };

  const handleToggleTask = async (task: Task) => {
    const response = await fetchApi(`/tasks/${task.id}`, {
      method: 'PATCH',
      body: JSON.stringify({ completed: !task.completed }),
    });

    if (response.ok) {
      await fetchTasks();
    }
  };

  const handleDeleteTask = async (id: string) => {
    if (!confirm('Delete this task?')) return;
    const response = await fetchApi(`/tasks/${id}`, { method: 'DELETE' });
    if (response.ok) triggerFetch();
  };

  if (authLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#EEDFD5]">
        <Loader2 className="h-12 w-12 animate-spin text-[#10C4B5]" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-[#EEDFD5] to-[#A7E6ED]/40">
      {/* Navbar */}
      <nav className="sticky top-0 z-10 bg-[#24273A] shadow-lg">
        <div className="mx-auto max-w-6xl px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-white">
            My Tasks <span className="text-[#10C4B5]">({total})</span>
          </h1>
          <button
            onClick={logout}
            className="rounded-xl p-3 text-white hover:bg-[#8E3A8C]/30"
          >
            <LogOut size={22} />
          </button>
        </div>
      </nav>

      <main className="mx-auto max-w-6xl px-6 py-10">
        {/* CREATE TASK */}
        <form
          onSubmit={handleCreateTask}
          className="mb-10 space-y-4 rounded-3xl bg-white p-6 shadow-lg"
        >
          <input
            type="text"
            placeholder="Task title"
            value={newTaskTitle}
            onChange={(e) => setNewTaskTitle(e.target.value)}
            className="w-full rounded-2xl border px-6 py-4 text-lg focus:ring-2 focus:ring-[#10C4B5]"
          />
          <textarea
            placeholder="Task description (optional)"
            value={newTaskDesc}
            onChange={(e) => setNewTaskDesc(e.target.value)}
            rows={3}
            className="w-full rounded-2xl border px-6 py-4 text-base focus:ring-2 focus:ring-[#10C4B5]"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-3 rounded-2xl bg-[#10C4B5] px-6 py-4 font-semibold text-white hover:bg-[#8E3A8C]"
          >
            <Plus size={20} />
            Add Task
          </button>
        </form>

        {/* SEARCH + FILTERS */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:w-80">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              placeholder="Search tasks"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-2xl border py-3 pl-12 pr-4 text-base focus:ring-2 focus:ring-[#10C4B5]"
            />
          </div>

          <div className="flex gap-3">
            {(['all', 'pending', 'completed'] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`rounded-full px-6 py-2 text-sm font-semibold capitalize transition ${
                  filter === f
                    ? 'bg-[#8E3A8C] text-white shadow'
                    : 'bg-white text-[#24273A] hover:bg-[#A7E6ED]'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* TASK LIST */}
        <div className="grid gap-5">
          {tasks.map((task) => (
            <div
              key={task.id}
              className={`group rounded-3xl bg-white p-6 shadow-md ${
                task.completed ? 'opacity-75' : ''
              }`}
            >
              <div className="flex justify-between items-start">
                <div className="flex gap-4">
                  <button
                    onClick={() => handleToggleTask(task)}
                    className={task.completed ? 'text-[#10C4B5]' : 'text-gray-300'}
                  >
                    {task.completed ? (
                      <CheckCircle size={26} />
                    ) : (
                      <Circle size={26} />
                    )}
                  </button>

                  <div>
                    <p
                      className={`text-lg font-medium ${
                        task.completed
                          ? 'line-through text-gray-400'
                          : 'text-[#24273A]'
                      }`}
                    >
                      {task.title}
                    </p>
                    {task.description && (
                      <p className="mt-1 text-sm text-gray-500">
                        {task.description}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex gap-2 opacity-0 group-hover:opacity-100">
                  <button
                    onClick={() => {
                      setEditingId(task.id);
                      setEditTitle(task.title);
                      setEditDesc(task.description || '');
                    }}
                    className="rounded-xl p-2 hover:bg-gray-100"
                  >
                    <Pencil size={18} />
                  </button>
                  <button
                    onClick={() => handleDeleteTask(task.id)}
                    className="rounded-xl p-2 hover:bg-red-50 text-red-500"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
