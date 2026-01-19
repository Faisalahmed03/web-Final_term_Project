"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { LoginSchema } from "@/lib/schemas";
import api from "@/lib/axios";
import Input from "@/components/Input";

export default function LoginPage() {
  const router = useRouter();
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(LoginSchema),
  });

const onSubmit = async (data: any) => {
  try {
    // 1. Send login request
    const response = await api.post("/supervisor/login", data);
    
    // 2. If status is 200/201 (Success), just move to dashboard
    if (response.status === 200 || response.status === 201) {
      alert("Login Successful!");
      router.push("/supervisor/dashboard");
    }
  } catch (error: any) {
    alert("Error: " + (error.response?.data?.message || "Login failed"));
  }
};
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md p-8 bg-white rounded-lg shadow-md">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">Login</h2>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Input 
            label="Username" 
            register={register("s_username")} 
            error={errors.s_username?.message} 
            placeholder="Enter your username"
          />
          <Input 
            label="Password" 
            type="password" 
            register={register("s_password")} 
            error={errors.s_password?.message} 
            placeholder="••••••••"
          />
          
          <button 
            type="submit" 
            className="w-full py-2 mt-4 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors font-semibold"
          >
            Sign In
          </button>
        </form>
        <p className="mt-4 text-sm text-center text-gray-500">
          Forgot password?
        </p>
      </div>
    </div>
  );
}