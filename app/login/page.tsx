"use client";
import { authClient } from "@/lib/auth-client";
import { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    await authClient.signIn.email({
      email,
      password,
      callbackURL: "/dashboard", 
    });
  };

  return (
    <div className="flex flex-col gap-4 max-w-sm mx-auto mt-20 p-6 border rounded-lg">
      <h1 className="text-2xl font-bold">Login</h1>
      <input 
        type="email" 
        placeholder="Email" 
        className="border p-2" 
        onChange={(e) => setEmail(e.target.value)} 
      />
      <input 
        type="password" 
        placeholder="Password" 
        className="border p-2" 
        onChange={(e) => setPassword(e.target.value)} 
      />
      <button 
        onClick={handleLogin}
        className="bg-blue-500 text-white p-2 rounded"
      >
        Sign In
      </button>
    </div>
  );
}