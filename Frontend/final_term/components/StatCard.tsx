export default function StatCard({ label, value, colorClass }: { label: string, value: string | number, colorClass: string }) {
  return (
    <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 flex flex-col">
      <span className="text-gray-500 text-xs font-semibold uppercase">{label}</span>
      <span className={`text-2xl font-bold mt-1 ${colorClass}`}>{value}</span>
    </div>
  );
}