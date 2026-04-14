import React, { useEffect, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth, db } from "./firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";

import Login from "./components/Login";
import Task from "./components/Task";
import AdminPanel from "./components/AdminPanel";

export default function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState("tasks");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (currentUser) => {
      if (!currentUser) {
        setUser(null);
        setLoading(false);
        return;
      }

      const ref = doc(db, "users", currentUser.uid);
      let snap = await getDoc(ref);

      // 🔥 cria user se não existir
      if (!snap.exists()) {
        await setDoc(ref, {
          uid: currentUser.uid,
          email: currentUser.email,
          displayName: currentUser.email.split("@")[0],
          isAdmin: false,
          blocked: false,
        });

        snap = await getDoc(ref);
      }

      const data = snap.data();

      if (data?.blocked) {
        alert("Usuário bloqueado");
        await signOut(auth);
        setLoading(false);
        return;
      }

      console.log("🔥 USER FINAL:", data);

      setUser({
        uid: currentUser.uid,
        email: currentUser.email,
        ...data,
      });

      setLoading(false);
    });

    return () => unsub();
  }, []);

  const logout = async () => {
    await signOut(auth);
    setUser(null);
  };

  if (loading) return <p>Carregando...</p>;
  if (!user) return <Login onLogin={setUser} />;

  return (
    <div>
      <button onClick={logout}>Sair</button>

      <h1>Lista de Tarefas</h1>

      <div>
        <button onClick={() => setPage("tasks")}>
          Tasks
        </button>

        {Boolean(user?.isAdmin) && (
          <button onClick={() => setPage("admin")}>
            Admin
          </button>
        )}
      </div>

      {page === "tasks" && <Task user={user} />}

      {page === "admin" && user?.isAdmin && (
        <AdminPanel />
      )}
    </div>
  );
}