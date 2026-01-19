import React from 'react';
import Link from 'next/link';

export default function HeroSection() {
  return (
    <section className="flex flex-col items-center justify-center px-4 py-20 text-center bg-white">

      <div className="mb-8 rounded-full bg-blue-50 px-4 py-1.5 text-[10px] font-bold tracking-widest text-blue-600 uppercase border border-blue-100">
        Welcome to
      </div>

      <h1 className="max-w-4xl text-5xl font-extrabold tracking-tight text-[#1a1a1a] md:text-6xl lg:text-7xl leading-tight">
        Smart Resource <br />
        <span className="text-[#2563eb]">Management System</span>
      </h1>

      <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
        <Link 
          href="/register/supervisor" 
          className="flex items-center gap-2 rounded-xl bg-[#2563eb] px-10 py-4 text-lg font-bold text-white shadow-lg shadow-blue-200 transition-all hover:bg-blue-700 active:scale-95"
        >
          Get Started
          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </Link>
    
        <Link 
          href="/login" 
          className="rounded-xl border border-gray-200 bg-white px-10 py-4 text-lg font-bold text-gray-900 transition-all hover:bg-gray-50 active:scale-95"
        >
          Log In
        </Link>
      </div>


      <p className="mt-6 text-sm text-gray-400">
        New supervisor? <Link href="/register/supervisor" className="text-blue-600 hover:underline">Create an account</Link> to begin.
      </p>
    </section>
  );
}