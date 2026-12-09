import {
  useCallback, useDeferredValue, useMemo, useOptimistic, useRef, useState,
  useTransition,
} from "react";
import { useSearchParams } from "react-router-dom";
import { useTasks } from "../TasksContext.js";
import { AddTaskForm } from "../components/AddTaskForm.js";
import { SearchBox } from "../components/SearchBox.js";
import { TaskList } from "../components/TaskList.js";

export default function HomePage() {
  const {
    tasks, loading,
    error,
    addTask, toggleTask,
    removeTask,
    reloadTasks,
  }= useTasks();

  const [optimisticTasks, addOptimisticTask] = useOptimistic(
    tasks,
    (currentTasks, newTask) => [
      ...currentTasks, 
      {...newTask, pending: true }, 
    ]
  );

  const [searchParams, setSearchParams] = useSearchParams();
  const rawFilter = searchParams.get("filter");
  const filter = ["active", "done"].includes (rawFilter) 
    ? rawFilter
    : "all";

  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const [isPending, startTransition] = useTransition();
  const searchRef = useRef(null);

  const handleAdd = useCallback(
    (text) => addTask(text), 
    [addTask] 
  );
}