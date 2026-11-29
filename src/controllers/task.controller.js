import taskRepository from "../repositories/task.repository.js";
import mongoose from "mongoose";
import { isOwnerOrAdmin } from "../utils/permissions.js";


//LISTAR TAREAS

const listarTask = async (req, res) => {
    try {
        const task = await taskRepository.listarTask();

        return res.status(200).json({
            ok: true,
            data: task
        });

    } catch (error) {
        console.error("Error al listar historial:", error);

        return res.status(500).json({
            ok: false,
            message: "Error al obtener las tareas"
        });
    }
};

//OBTENER TAREAS POR ID

export const obtenerTask = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: 'El id no es válido' });
    }

    const task = await taskRepository.obtenerTaskPorId(id);
console.log(task);

    if (!task) {
      return res.status(404).json({ message: 'Tarea no encontrada' });
    }

    return res.status(200).json(task);
  } catch (error) {
    return res.status(500).json({ message: 'Error al obtener la tarea', error: error.message });
  }
};

//BORRAR TAREAS 

const removeTask = async (req, res) => {
  const task = await taskRepository.obtenerTaskPorId(req.params.id);
  if (!task) {
    throw new HttpError(404, "Esa tarea no existe");
  }
  if (!isOwnerOrAdmin(req.user, task.author)) {
    throw new HttpError(403, "Solo el autor un admin pueden borrar esta tarea");
  }

  await taskRepository.deleteTask(task);
  res.json({ message: "Tarea eliminada de la lista de tareas" });
};




export default {listarTask, obtenerTask, removeTask};