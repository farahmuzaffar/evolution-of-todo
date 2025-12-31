'use client';

import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Loader2, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Home() {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && user) {
      router.push('/tasks');
    }
  }, [user, isLoading, router]);

  if (isLoading || user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#EEDFD5]">
        <Loader2 className="h-12 w-12 animate-spin text-[#10C4B5]" />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#EEDFD5] to-[#A7E6ED]/40 px-6">
      <div className="max-w-2xl text-center">
        <h1 className="text-5xl font-bold tracking-tight text-[#24273A]">
          Organize your life, <br />
          <span className="text-[#8E3A8C]">one task at a time</span>
        </h1>

        <p className="mt-6 text-lg text-gray-600">
          A modern, clean Todo app built for Hackathon Phase II.
          Simple. Fast. Beautiful.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row justify-center gap-5">
          <Link
            href="/login"
            className="inline-flex items-center justify-center gap-3 rounded-2xl bg-[#10C4B5] px-8 py-4 text-base font-semibold text-white shadow-md hover:bg-[#8E3A8C] transition"
          >
            Get Started
            <ArrowRight size={20} />
          </Link>

          <Link
            href="/register"
            className="inline-flex items-center justify-center rounded-2xl bg-white px-8 py-4 text-base font-semibold text-[#24273A] shadow-md hover:bg-[#A7E6ED]/40 transition"
          >
            Create Account
          </Link>
        </div>
      </div>
    </div>
  );
}
