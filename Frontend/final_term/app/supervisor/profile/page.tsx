"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { UpdateProfileSchema } from "@/lib/schemas";
import api from "@/lib/axios";
import Input from "@/components/Input";

export default function ProfilePage() {
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(UpdateProfileSchema)
  });

  const onSubmit = async (data: any) => {
    try {
      // Axios Call 3: Update Supervisor (PUT)
      await api.put(`/supervisor/profile`, data);
      alert("Profile updated!");
    } catch (err) {
      alert("Update failed");
    }
  };

  return (
    <div className="max-w-lg mx-auto mt-10 p-6 bg-white rounded shadow">
      <h2 className="text-xl font-bold mb-4">Edit Profile</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input label="Full Name" register={register("s_fullname")} error={errors.s_fullname?.message} />
        <Input label="Email" type="email" register={register("s_email")} error={errors.s_email?.message} />
        <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded">
          Save Changes
        </button>
      </form>
    </div>
  );
}