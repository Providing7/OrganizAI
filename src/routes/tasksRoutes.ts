import { Router } from "express";
import * as taskController from "../controllers/taskController";

const router = Router();

// Listar tasks
router.get("/", taskController.getTasks);

// Criar task
router.post("/", taskController.createTask);

// Atualizar task
router.put("/:id", taskController.updateTask);

// Deletar task
router.delete("/:id", taskController.deleteTask);

export default router;
