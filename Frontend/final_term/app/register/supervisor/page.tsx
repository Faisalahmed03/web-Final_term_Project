"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import api from "@/lib/axios";

export default function SupervisorRegister() {
  const [form, setForm] = useState({
    s_username: "",
    s_password: "",
    s_fullname: "",
    s_email: "",
    adminId: 1, // Ensure an Admin with ID 1 exists in your DB
  });
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post("/supervisor/register", form);
      alert("Registration Successful!");
      router.push("/login");
    } catch (err: any) {
      alert(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 p-4">
      <form onSubmit={handleSubmit} className="w-full max-w-md rounded-lg bg-white p-8 shadow-md">
        <h2 className="mb-6 text-2xl font-bold text-gray-800">Signup</h2>
        <div className="space-y-4">
          {/* Added text-gray-900 for typed text and placeholder-gray-500 for the hint */}
          <input 
            className="w-full rounded border border-gray-300 p-2 text-gray-900 placeholder-gray-500 focus:border-blue-500 outline-none" 
            placeholder="Full Name" 
            onChange={(e) => setForm({ ...form, s_fullname: e.target.value })} 
            required 
          />
          <input 
            className="w-full rounded border border-gray-300 p-2 text-gray-900 placeholder-gray-500 focus:border-blue-500 outline-none" 
            type="email" 
            placeholder="Email" 
            onChange={(e) => setForm({ ...form, s_email: e.target.value })} 
            required 
          />
          <input 
            className="w-full rounded border border-gray-300 p-2 text-gray-900 placeholder-gray-500 focus:border-blue-500 outline-none" 
            placeholder="Username" 
            onChange={(e) => setForm({ ...form, s_username: e.target.value })} 
            required 
          />
          <input 
            className="w-full rounded border border-gray-300 p-2 text-gray-900 placeholder-gray-500 focus:border-blue-500 outline-none" 
            type="password" 
            placeholder="Password" 
            onChange={(e) => setForm({ ...form, s_password: e.target.value })} 
            required 
          />
          <button type="submit" className="w-full rounded bg-blue-600 py-2 text-white font-bold hover:bg-blue-700 transition-colors">
            Register
          </button>
        </div>
      </form>
    </div>
  );
}