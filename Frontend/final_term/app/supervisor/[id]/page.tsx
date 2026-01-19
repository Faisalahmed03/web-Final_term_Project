"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import api from "@/lib/axios";

export default function SupervisorDetails() {
  const { id } = useParams(); // Hook to get the ID from the URL
  const router = useRouter();
  const [supervisor, setSupervisor] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSupervisor = async () => {
      try {
        // Calls GET http://localhost:5000/supervisor/:id
        const res = await api.get(`/supervisor/${id}`);
        setSupervisor(res.data);
      } catch (err) {
        console.error("User not found", err);
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchSupervisor();
  }, [id]);

  if (loading) return <div className="p-10 text-gray-900">Loading details...</div>;
  if (!supervisor) return <div className="p-10 text-red-500">Supervisor not found.</div>;

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <button 
        onClick={() => router.back()} 
        className="mb-6 text-blue-600 hover:underline flex items-center gap-2"
      >
        ← Back to Team
      </button>

      <div className="max-w-2xl bg-white rounded-2xl shadow-sm border p-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6 border-b pb-4">
          Supervisor Profile
        </h1>
        
        <div className="space-y-4">
          <div className="flex justify-between border-b py-2">
            <span className="text-gray-500 font-medium">User ID:</span>
            <span className="text-gray-900 font-mono">{supervisor.s_id}</span>
          </div>
          <div className="flex justify-between border-b py-2">
            <span className="text-gray-500 font-medium">Full Name:</span>
            <span className="text-gray-900">{supervisor.s_fullname}</span>
          </div>
          <div className="flex justify-between border-b py-2">
            <span className="text-gray-500 font-medium">Username:</span>
            <span className="text-gray-900 font-italic">{supervisor.s_username}</span>
          </div>
          <div className="flex justify-between py-2">
            <span className="text-gray-500 font-medium">Email Address:</span>
            <span className="text-gray-900">{supervisor.s_email}</span>
          </div>
        </div>
      </div>
    </div>
  );
}