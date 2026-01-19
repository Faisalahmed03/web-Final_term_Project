"use client";
import api from "@/lib/axios";

export default function RequestTable({ data, refresh }: { data: any[]; refresh: () => void }) {
  const handleAction = async (id: number, status: string) => {
    try {
      // Axios Call: Responding to a request
      await api.put(`/requests/${id}`, { r_status: status });
      refresh(); // Reload data after update
    } catch (err) {
      alert("Failed to update request");
    }
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b text-gray-400 text-sm">
            <th className="py-2">Request Name</th>
            <th>Type</th>
            <th>Status</th>
            <th className="text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {data.map((req) => (
            <tr key={req.r_id} className="border-b hover:bg-gray-50 text-sm">
              <td className="py-3 font-medium text-gray-800">{req.r_name}</td>
              <td className="text-gray-600">{req.r_type}</td>
              <td>
                <span className={`px-2 py-1 rounded text-xs font-bold ${
                  req.r_status === 'Pending' ? 'bg-orange-100 text-orange-600' : 'bg-green-100 text-green-600'
                }`}>
                  {req.r_status}
                </span>
              </td>
              <td className="text-right space-x-2">
                <button 
                  onClick={() => handleAction(req.r_id, 'Approved')}
                  className="bg-green-500 text-white px-3 py-1 rounded text-xs hover:bg-green-600"
                >
                  Approve
                </button>
                <button 
                   onClick={() => handleAction(req.r_id, 'Rejected')}
                   className="bg-red-500 text-white px-3 py-1 rounded text-xs hover:bg-red-600"
                >
                  Reject
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}