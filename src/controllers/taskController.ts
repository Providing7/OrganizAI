import { Request, Response } from "express";
import * as taskService from "../services/taskService";

// responsável por lidar com a request/response

export const getTasks = (req: Request, res: Response): void => {
  try {
    const tasks = taskService.getTasks();
    res.status(200).json(tasks);
  } catch (error) {
    console.error("Erro ao listar tasks:", error);
    res.status(500).json({ message: "Erro interno do servidor" });
  }
};

// cria uma nova task
export const createTask = (req: Request, res: Response): void => {
  try {
    const { title, description, color, favorite } = req.body;

    if (!title || !description) {
      res.status(400).json({ message: "Título e descrição são obrigatórios" });
      return;
    }

    const newTask = taskService.createTask(title, description, color, favorite);
    res.status(201).json(newTask);
  } catch (error) {
    console.error("Erro ao criar task:", error);
    res.status(500).json({ message: "Erro interno do servidor" });
  }
};

// atualiza uma task existente
export const updateTask = (req: Request, res: Response): void => {
  try {
    const { id } = req.params;
    const updatedTask = taskService.updateTask(parseInt(id), req.body);

    if (!updatedTask) {
      res.status(404).json({ message: "Task não encontrada" });
      return;
    }

    res.status(200).json(updatedTask);
  } catch (error) {
    console.error("Erro ao atualizar task:", error);
    res.status(500).json({ message: "Erro interno do servidor" });
  }
};
// deleta uma task
export const deleteTask = (req: Request, res: Response): void => {
  try {
    const { id } = req.params;
    const success = taskService.deleteTask(parseInt(id));

    if (!success) {
      res.status(404).json({ message: "Task não encontrada" });
      return;
    }

    res.status(204).send(); // No Content
  } catch (error) {
    console.error("Erro ao deletar task:", error);
    res.status(500).json({ message: "Erro interno do servidor" });
  }
};
