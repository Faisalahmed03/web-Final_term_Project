"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();

  const menuItems = [
    { name: "Dashboard", path: "/supervisor/dashboard" },
    { name: "Team Overview", path: "/supervisor/team" },
  
  
  ];

  return (
    <div className="w-64 bg-[#1e293b] text-white h-screen p-4 flex flex-col">
      <h2 className="text-xl font-bold mb-8 px-2">Supervisor</h2>
      <nav className="flex-1">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            href={item.path}
            className={`block py-2.5 px-4 rounded transition-colors mb-1 ${
              pathname === item.path ? "bg-blue-600" : "hover:bg-gray-700 text-gray-300"
            }`}
          >
            {item.name}
          </Link>
        ))}
      </nav>
      <button 
        onClick={() => { localStorage.clear(); window.location.href = "/"; }}
        className="mt-auto block py-2.5 px-4 text-red-400 hover:bg-gray-700 rounded"
      >
        Logout
      </button>
    </div>
  );
}