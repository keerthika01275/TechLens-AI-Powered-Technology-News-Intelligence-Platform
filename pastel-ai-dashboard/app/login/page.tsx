"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/providers/auth-context";
import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";
import { Sparkles, Mail, Lock, User as UserIcon } from "lucide-react";
import { toast } from "sonner";

export default function LoginPage() {
  const [isRegister, setIsRegister] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const { login, register } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (isRegister) {
        if (!fullName.trim()) throw new Error("Full Name is required");
        await register(fullName, email, password);
        toast.success("Account created successfully!");
      } else {
        await login(email, password);
        toast.success("Logged in successfully!");
      }
      router.push("/");
    } catch (err: any) {
      toast.error(err.message || "Authentication failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen">
      <Sidebar />
      <section className="flex-1 p-6">
        <div className="flex flex-col gap-6">
          <Topbar />
          <div className="glass flex min-h-[calc(100vh-140px)] items-center justify-center rounded-[32px] p-8">
            <div className="w-full max-w-md rounded-3xl bg-white/80 p-8 shadow-xl backdrop-blur-md dark:bg-gray-800/80">
              <div className="text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-tr from-pink-400 to-purple-500 text-white">
                  <Sparkles size={24} />
                </div>
                <h2 className="mt-4 text-3xl font-bold">
                  {isRegister ? "Create Account" : "Welcome Back"}
                </h2>
                <p className="mt-2 text-sm text-[var(--text-secondary)]">
                  {isRegister
                    ? "Join TechLens to curate technology intelligence"
                    : "Access your technology dashboard & AI insights"}
                </p>
              </div>

              <form onSubmit={handleSubmit} className="mt-8 space-y-4">
                {isRegister && (
                  <div>
                    <label className="text-xs font-semibold text-gray-600 dark:text-gray-300">Full Name</label>
                    <div className="mt-1 flex items-center gap-3 rounded-2xl border border-pink-200 bg-white/70 px-4 py-3 dark:bg-gray-700/50">
                      <UserIcon size={18} className="text-pink-500" />
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Keerthika"
                        className="w-full bg-transparent text-sm outline-none"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="text-xs font-semibold text-gray-600 dark:text-gray-300">Email Address</label>
                  <div className="mt-1 flex items-center gap-3 rounded-2xl border border-pink-200 bg-white/70 px-4 py-3 dark:bg-gray-700/50">
                    <Mail size={18} className="text-pink-500" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="user@techlens.ai"
                      className="w-full bg-transparent text-sm outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-gray-600 dark:text-gray-300">Password</label>
                  <div className="mt-1 flex items-center gap-3 rounded-2xl border border-pink-200 bg-white/70 px-4 py-3 dark:bg-gray-700/50">
                    <Lock size={18} className="text-pink-500" />
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full bg-transparent text-sm outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="mt-6 w-full rounded-2xl bg-gradient-to-r from-pink-500 to-purple-500 py-3.5 text-sm font-semibold text-white shadow-lg transition-all hover:scale-[1.02] disabled:opacity-50"
                >
                  {loading ? "Processing..." : isRegister ? "Sign Up" : "Sign In"}
                </button>
              </form>

              <div className="mt-6 text-center text-xs">
                <button
                  onClick={() => setIsRegister(!isRegister)}
                  className="font-semibold text-pink-600 hover:underline"
                >
                  {isRegister
                    ? "Already have an account? Sign In"
                    : "Don't have an account? Register"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
