import { Task } from "../models/Task";

let tasks: Task[] = [];
let nextId = 1;

// Listar tasks (favoritas no topo)
export const getTasks = (): Task[] => {
  return tasks.sort((a, b) => (b.favorite ? 1 : 0) - (a.favorite ? 1 : 0));
};

// Criar nova task
export const createTask = (
  title: string,
  description: string,
  color: string,
  favorite: boolean = false
): Task => {
  const newTask: Task = {
    id: nextId++,
    title,
    description,
    color,
    favorite,
  };
  tasks.push(newTask);
  return newTask;
};

// Atualizar task
export const updateTask = (id: number, data: Partial<Task>): Task | null => {
  const task = tasks.find((t) => t.id === id);
  if (!task) return null;

  Object.assign(task, data);
  return task;
};

// Deletar task
export const deleteTask = (id: number): boolean => {
  const initialLength = tasks.length;
  tasks = tasks.filter((t) => t.id !== id);
  return tasks.length < initialLength;
};

