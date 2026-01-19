"use client";
import { useEffect, useState } from "react";
import api from "@/lib/axios";
import Link from 'next/link';

export default function TeamOverview() {
  const [supervisors, setSupervisors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTeam = async () => {
      try {
        const res = await api.get("/supervisor");
        setSupervisors(res.data);
      } catch (err) {
        console.error("Error fetching team data:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchTeam();
  }, []);

  if (loading) return <div className="p-10 text-center text-gray-900 font-semibold">Loading Team Overview...</div>;

  return (
    <div className="min-h-screen bg-gray-50 p-8 text-gray-900">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Team Overview</h1>
          <p className="text-gray-600">List of all active supervisors in the system</p>
        </div>
        <div className="bg-blue-100 px-4 py-2 rounded-full text-blue-700 font-bold border border-blue-200">
          Total: {supervisors.length}
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <table className="w-full text-left border-separate border-spacing-0">
          <thead>
            <tr className="bg-gray-100 text-gray-700 uppercase text-xs tracking-wider">
              <th className="py-4 px-6 font-bold border-b border-gray-200">Supervisor ID</th>
              <th className="py-4 px-6 font-bold border-b border-gray-200">Full Name</th>
              <th className="py-4 px-6 font-bold border-b border-gray-200 text-center">Profile</th>
            </tr>
          </thead>
          <tbody className="text-gray-800 text-sm">
            {supervisors.length > 0 ? (
              supervisors.map((sup: any) => (
                <tr key={sup.s_id} className="hover:bg-gray-50 transition-colors">
                  <td className="py-4 px-6 font-mono text-blue-600 font-bold border-b border-gray-100">{sup.s_id}</td>
                  <td className="py-4 px-6 font-semibold text-gray-900 border-b border-gray-100">{sup.s_fullname}</td>
                  <td className="py-4 px-6 text-center border-b border-gray-100">
                    <Link 
                      href={`/supervisor/${sup.s_id}`} 
                      className="bg-blue-50 text-blue-600 px-3 py-1.5 rounded-md hover:bg-blue-600 hover:text-white transition-all font-bold text-xs inline-block"
                    >
                      View Profile
                    </Link>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="py-10 text-center text-gray-400">
                  No supervisors found in the system.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}