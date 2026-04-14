import React, { useEffect, useState } from "react";
import { db, storage } from "../firebase";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  updateDoc,
  serverTimestamp,
} from "firebase/firestore";

import {
  ref,
  uploadBytes,
  getDownloadURL,
} from "firebase/storage";

export default function Task({ user }) {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState("");
  const [file, setFile] = useState(null);
  const [editId, setEditId] = useState(null);

  const refCol = collection(db, "tasks");

  const load = async () => {
    const snap = await getDocs(refCol);
    setTasks(
      snap.docs.map((d) => ({ ...d.data(), id: d.id }))
    );
  };

  useEffect(() => {
    load();
  }, []);

  // 🔥 upload imagem
  const uploadImage = async (file) => {
    const storageRef = ref(
      storage,
      `tasks/${Date.now()}_${file.name}`
    );

    await uploadBytes(storageRef, file);
    return await getDownloadURL(storageRef);
  };

  const save = async () => {
    if (!text && !file) return;

    let imageUrl = null;

    if (file) {
      imageUrl = await uploadImage(file);
    }

    if (editId) {
      await updateDoc(doc(db, "tasks", editId), {
        text,
        ...(imageUrl && { imageUrl }),
      });

      setEditId(null);
    } else {
      await addDoc(refCol, {
        text,
        imageUrl,
        userId: user.uid,
        name: user.displayName,
        createdAt: serverTimestamp(),
      });
    }

    setText("");
    setFile(null);
    load();
  };

  const remove = async (id) => {
    await deleteDoc(doc(db, "tasks", id));
    load();
  };

  const edit = (task) => {
    setText(task.text);
    setEditId(task.id);
  };

  return (
    <div>
      <h2>Tarefas</h2>

      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Digite a tarefa"
      />

      <input
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
      />

      <button onClick={save}>
        {editId ? "Salvar" : "Adicionar"}
      </button>

      <ul>
        {tasks.map((t) => (
          <li key={t.id}>
            <p>
              {t.name}: {t.text}
            </p>

            {/* imagem */}
            {t.imageUrl && (
              <img
                src={t.imageUrl}
                alt="task"
                style={{
                  width: 150,
                  borderRadius: 8,
                  marginTop: 8,
                }}
              />
            )}

            <div>
              <button onClick={() => edit(t)}>
                Editar
              </button>

              <button onClick={() => remove(t.id)}>
                Excluir
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}