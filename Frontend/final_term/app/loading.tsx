"use client";

export default function Loading() {
  return (
    <div className="flex flex-col items-center justify-center h-screen w-full bg-gray-50">
      {/* Spinning Circle */}
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600 mb-4"></div>
      
      {/* Simple Text */}
      <p className="text-gray-600 font-medium animate-pulse">
        Loading System Data...
      </p>
    </div>
  );
}