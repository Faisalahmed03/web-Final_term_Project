// components/Input.tsx
interface InputProps {
  label: string;
  register: any;
  error?: any;
  type?: string;
  placeholder?: string;
}

export default function Input({ label, register, error, type = "text", placeholder }: InputProps) {
  return (
    <div className="mb-4 text-left">
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        {...register}
        className={`w-full p-2 border rounded-md outline-none transition-all 
          text-gray-900 placeholder-gray-500 bg-white
          ${error ? "border-red-500" : "border-gray-300 focus:border-blue-500"}`}
      />
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
}