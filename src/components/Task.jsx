// src/components/Task.jsx
import React, { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, addDoc, getDocs, deleteDoc, doc } from "firebase/firestore";

export default function Task({ user }) {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");

  const tasksCollection = collection(db, "tasks");

  const fetchTasks = async () => {
    const data = await getDocs(tasksCollection);
    setTasks(data.docs.map(doc => ({ ...doc.data(), id: doc.id })));
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = async () => {
    if (!newTask) return;
    await addDoc(tasksCollection, { text: `${user.displayName}: ${newTask}` });
    setNewTask("");
    fetchTasks();
  };

  const removeTask = async (id) => {
    await deleteDoc(doc(db, "tasks", id));
    fetchTasks();
  };

  return (
    <div>
      <h2>Lista de Tarefas</h2>
      <input type="text" value={newTask} onChange={e => setNewTask(e.target.value)} placeholder="Nova tarefa" />
      <button onClick={addTask}>Adicionar</button>
      <ul>
        {tasks.map(task => (
          <li key={task.id}>
            {task.text} <button onClick={() => removeTask(task.id)}>Excluir</button>
          </li>
        ))}
      </ul>
    </div>
  );
}