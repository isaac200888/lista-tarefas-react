import React, { useEffect, useState } from "react";
import { db } from "../firebase";
import {
  collection,
  getDocs,
  updateDoc,
  deleteDoc,
  doc,
} from "firebase/firestore";

export default function AdminPanel() {
  const [users, setUsers] = useState([]);

  const load = async () => {
    const snap = await getDocs(collection(db, "users"));
    setUsers(snap.docs.map((d) => ({ ...d.data(), id: d.id })));
  };

  useEffect(() => {
    load();
  }, []);

  const toggleAdmin = async (id, value) => {
    await updateDoc(doc(db, "users", id), {
      isAdmin: !value,
    });
    load();
  };

  const toggleBlock = async (id, value) => {
    await updateDoc(doc(db, "users", id), {
      blocked: !value,
    });
    load();
  };

  const remove = async (id) => {
    await deleteDoc(doc(db, "users", id));
    load();
  };

  return (
    <div>
      <h2>Admin Panel</h2>

      <ul>
        {users.map((u) => (
          <li key={u.id}>
            {u.email} | Admin: {String(u.isAdmin)} | Blocked: {String(u.blocked)}

            <button onClick={() => toggleAdmin(u.id, u.isAdmin)}>
              Admin
            </button>

            <button onClick={() => toggleBlock(u.id, u.blocked)}>
              Bloquear
            </button>

            <button onClick={() => remove(u.id)}>
              Excluir
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}