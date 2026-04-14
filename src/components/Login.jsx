import React, { useState } from "react";
import { auth } from "../firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mode, setMode] = useState("login");

  const register = async () => {
    const res = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

    onLogin(res.user);
  };

  const login = async () => {
    const res = await signInWithEmailAndPassword(
      auth,
      email,
      password
    );

    onLogin(res.user);
  };

  return (
    <div>
      <h2>{mode === "login" ? "Login" : "Cadastro"}</h2>

      <input
        placeholder="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="senha"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      {mode === "login" ? (
        <button onClick={login}>Entrar</button>
      ) : (
        <button onClick={register}>Criar conta</button>
      )}

      <button onClick={() =>
        setMode(mode === "login" ? "register" : "login")
      }>
        Trocar modo
      </button>
    </div>
  );
}