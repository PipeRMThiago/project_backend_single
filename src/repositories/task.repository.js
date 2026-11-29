import { taskModel } from "../models/task.model.js";

const listarTask = async () => {
    return await taskModel.find().sort({
        created_at: -1
    });
};

const obtenerTaskPorId = async (id) => {
    
  return await taskModel.findById(id);
};

const deleteTask = async (id) => {
    return await taskModel.deleteOne();
}


export default {
    listarTask,
    obtenerTaskPorId,
    deleteTask
}