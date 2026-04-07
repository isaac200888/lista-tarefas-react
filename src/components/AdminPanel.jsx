// src/components/AdminPanel.jsx
import React, { useEffect, useState } from "react";
import { db } from "../firebase"; // << CORRIGIDO
import { collection, getDocs, updateDoc, doc } from "firebase/firestore";

export default function AdminPanel() {
  const [featureFlags, setFeatureFlags] = useState([]);
  const [users, setUsers] = useState([]);

  const fetchFeatureFlags = async () => {
    const data = await getDocs(collection(db, "featureFlags"));
    setFeatureFlags(data.docs.map(doc => ({ ...doc.data(), id: doc.id })));
  };

  const fetchUsers = async () => {
    const data = await getDocs(collection(db, "users"));
    setUsers(data.docs.map(doc => ({ ...doc.data(), id: doc.id })));
  };

  const toggleFeature = async (id, current) => {
    await updateDoc(doc(db, "featureFlags", id), { enabled: !current });
    fetchFeatureFlags();
  };

  const toggleAdmin = async (id, current) => {
    await updateDoc(doc(db, "users", id), { isAdmin: !current });
    fetchUsers();
  };

  useEffect(() => {
    fetchFeatureFlags();
    fetchUsers();
  }, []);

  return (
    <div>
      <h2>Painel Administrativo</h2>
      <h3>Feature Flags</h3>
      <ul>
        {featureFlags.map(flag => (
          <li key={flag.id}>
            {flag.name}: {flag.enabled ? "ON" : "OFF"}
            <button onClick={() => toggleFeature(flag.id, flag.enabled)}>Alternar</button>
          </li>
        ))}
      </ul>
      <h3>Usuários</h3>
      <ul>
        {users.map(u => (
          <li key={u.id}>
            {u.displayName} ({u.email}) - Admin: {u.isAdmin ? "Sim" : "Não"}
            <button onClick={() => toggleAdmin(u.id, u.isAdmin)}>Alternar Admin</button>
          </li>
        ))}
      </ul>
    </div>
  );
}