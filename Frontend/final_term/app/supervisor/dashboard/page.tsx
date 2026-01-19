// SupervisorDashboard.tsx
"use client";
import { useEffect, useState } from "react";
// Remove useRouter if you don't need it for other things
import api from "@/lib/axios"; 
import RequestTable from "@/components/RequestTable";
import StatCard from "@/components/StatCard";

export default function SupervisorDashboard() {
  const [requests, setRequests] = useState([]);
  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchDashboardData = async () => {
    try {
      const [resReq, resAssets] = await Promise.all([
        api.get("/supervisor/request-info"),
        api.get("/supervisor/assets")
      ]);
      
      setRequests(resReq.data);
      setAssets(resAssets.data);
    } catch (err: any) {
      console.error("Dashboard Fetch Error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Just fetch data immediately, no token check required
    fetchDashboardData();
  }, []);

  if (loading) return <div className="p-10 text-center">Verifying session...</div>;

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Supervisor Portal</h1>
        <p className="text-gray-500">Resource Management & Approvals</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatCard label="Total Requests" value={requests.length} colorClass="text-blue-600" />
        <StatCard label="Assets Seen" value={assets.length} colorClass="text-green-600" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
         <h2 className="text-xl font-semibold mb-4 text-gray-900">
           Pending Resource Requests
        </h2>
          <RequestTable data={requests} refresh={fetchDashboardData} />
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-fit">
        <h2 className="text-xl font-semibold mb-4 text-gray-900">
            Available Rrsources  
          </h2>
          <div className="space-y-3">
            {assets.map((asset: any) => (
              <div key={asset.as_id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span className="font-medium text-gray-700">{asset.as_name}</span>
                <span className="text-xs font-bold text-green-500 uppercase">{asset.as_status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}