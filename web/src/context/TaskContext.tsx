
// web\src\context\TaskContext.tsx
"use client";

import React, { createContext, useContext, useState, useCallback, useEffect, useRef } from "react";
import { fetchApi } from "@/lib/api";
import { useAuth } from "./AuthContext";

interface Task {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  created_at: string;
}

interface TaskContextType {
  tasks: Task[];
  total: number;
  isLoading: boolean;
  fetchTasks: (params?: { q?: string; completed?: boolean }) => Promise<void>;
  refreshTasks: () => Promise<void>;
}

// THIS WAS LIKELY MISSING:
const TaskContext = createContext<TaskContextType | undefined>(undefined);

export function TaskProvider({ children }: { children: React.ReactNode }) {
  const { user, isLoading: authLoading } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [total, setTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  
  // Ref to store params without triggering the infinite loop
  const lastParamsRef = useRef<{ q?: string; completed?: boolean }>({});

  const fetchTasks = useCallback(async (params?: { q?: string; completed?: boolean }) => {
    if (!user) return;
    
    if (params) {
      lastParamsRef.current = params;
    }
    
    setIsLoading(true);
    try {
      const p = lastParamsRef.current;
      const searchParams = new URLSearchParams();
      if (p.q) searchParams.append("q", p.q);
      if (p.completed !== undefined) searchParams.append("completed", String(p.completed));
      
      const queryString = searchParams.toString();
      const response = await fetchApi(`/tasks${queryString ? `?${queryString}` : ""}`);
      
      if (response.ok) {
        const data = await response.json();
        // (debug logging removed)
        setTasks(data.items || []);
        setTotal(data.total || 0);
      }
    } catch (error) {
      console.error("Failed to fetch tasks:", error);
    } finally {
      setIsLoading(false);
    }
  }, [user?.id]); // Stable dependency

  const refreshTasks = useCallback(async () => {
  await fetchTasks({});  // ✅ Clear lastParamsRef, fetch ALL tasks
}, [fetchTasks]);

  useEffect(() => {
    // Only fetch if auth is finished and we have a user
    if (!authLoading && user?.id) {
      fetchTasks();
    }
  }, [authLoading, user?.id, fetchTasks]);

  return (
    <TaskContext.Provider value={{ tasks, total, isLoading, fetchTasks, refreshTasks }}>
      {children}
    </TaskContext.Provider>
  );
}

export function useTasks() {
  const context = useContext(TaskContext);
  if (context === undefined) {
    throw new Error("useTasks must be used within a TaskProvider");
  }
  return context;
}