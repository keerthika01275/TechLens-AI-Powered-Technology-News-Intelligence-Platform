"use client";

import { useState } from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";
import { LiveTicker } from "@/components/dashboard/live-ticker";
import { useAuth } from "@/components/providers/auth-context";
import { useWebSocket } from "@/components/providers/websocket-provider";
import { Settings, Shield, Database, Radio, RefreshCw, CheckCircle, Cpu, BellRing } from "lucide-react";
import { toast } from "sonner";

export default function SettingsPage() {
  const { user } = useAuth();
  const { isConnected } = useWebSocket();

  const [aiModel, setAiModel] = useState("qwen2.5:3b");
  const [autoSyncFreq, setAutoSyncFreq] = useState("5m");
  const [enableNotifications, setEnableNotifications] = useState(true);

  const handleSaveSettings = () => {
    toast.success("Settings saved successfully!");
  };

  return (
    <main className="flex min-h-screen">
      <Sidebar />
      <section className="flex-1 p-6">
        <div className="flex flex-col gap-6">
          <Topbar />
          <LiveTicker />

          <div className="glass min-h-[calc(100vh-140px)] rounded-[32px] p-8">
            <div>
              <h1 className="text-4xl font-bold text-gradient flex items-center gap-3">
                <Settings className="text-pink-500" /> Platform Settings & Telemetry
              </h1>
              <p className="mt-2 text-muted-foreground">
                Manage backend connection options, real-time WebSocket preferences, and AI summarization parameters.
              </p>
            </div>

            <div className="mt-8 space-y-6 max-w-3xl">
              {/* Account Profile */}
              <div className="glass rounded-3xl p-6 border border-pink-100/60 dark:border-pink-900/30">
                <h3 className="text-xl font-bold flex items-center gap-2 text-gray-900 dark:text-white">
                  <Shield size={20} className="text-pink-500" /> User Profile & Role
                </h3>
                <div className="mt-4 space-y-3 text-sm">
                  <div className="flex justify-between py-2 border-b border-pink-100 dark:border-pink-900/30">
                    <span className="text-muted-foreground">Full Name:</span>
                    <span className="font-semibold">{user?.full_name || "Guest User"}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-pink-100 dark:border-pink-900/30">
                    <span className="text-muted-foreground">Email Address:</span>
                    <span className="font-semibold">{user?.email || "Not signed in"}</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-muted-foreground">Authorization Role:</span>
                    <span className="font-semibold text-pink-600 dark:text-pink-300">{user?.role || "GUEST"}</span>
                  </div>
                </div>
              </div>

              {/* AI Engine Settings */}
              <div className="glass rounded-3xl p-6 border border-pink-100/60 dark:border-pink-900/30">
                <h3 className="text-xl font-bold flex items-center gap-2 text-gray-900 dark:text-white">
                  <Cpu size={20} className="text-pink-500" /> AI Intelligence Engine Config
                </h3>
                <div className="mt-4 space-y-4 text-sm">
                  <div>
                    <label className="text-xs font-semibold text-muted-foreground">Local AI Model Target</label>
                    <select
                      value={aiModel}
                      onChange={(e) => setAiModel(e.target.value)}
                      className="mt-1.5 w-full rounded-2xl border border-pink-200 bg-white/80 dark:bg-gray-800/80 p-3 text-sm outline-none dark:border-pink-900/40"
                    >
                      <option value="qwen2.5:3b">Ollama qwen2.5:3b (Recommended)</option>
                      <option value="llama3:latest">Ollama Llama 3</option>
                      <option value="mistral:7b">Ollama Mistral 7B</option>
                    </select>
                  </div>

                  <div className="flex justify-between py-2 border-t border-pink-100 dark:border-pink-900/30">
                    <span className="text-muted-foreground">Offline Resilient Fallback Engine:</span>
                    <span className="font-semibold text-green-600 dark:text-green-400 flex items-center gap-1">
                      <CheckCircle size={14} /> Active
                    </span>
                  </div>
                </div>
              </div>

              {/* Real-Time WebSocket Settings */}
              <div className="glass rounded-3xl p-6 border border-pink-100/60 dark:border-pink-900/30">
                <h3 className="text-xl font-bold flex items-center gap-2 text-gray-900 dark:text-white">
                  <Radio size={20} className="text-pink-500" /> Real-Time Telemetry & WebSockets
                </h3>
                <div className="mt-4 space-y-4 text-sm">
                  <div className="flex justify-between items-center py-2 border-b border-pink-100 dark:border-pink-900/30">
                    <span className="text-muted-foreground">Live WebSocket Server Status:</span>
                    <span className={`font-semibold flex items-center gap-1.5 ${isConnected ? "text-green-600 dark:text-green-400" : "text-amber-500"}`}>
                      <div className={`h-2.5 w-2.5 rounded-full ${isConnected ? "bg-green-500 animate-ping" : "bg-amber-500"}`} />
                      {isConnected ? "Connected (ws://127.0.0.1:8000/ws/live)" : "Connecting / Standby"}
                    </span>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-muted-foreground">Automatic Feed Sync Frequency</label>
                    <select
                      value={autoSyncFreq}
                      onChange={(e) => setAutoSyncFreq(e.target.value)}
                      className="mt-1.5 w-full rounded-2xl border border-pink-200 bg-white/80 dark:bg-gray-800/80 p-3 text-sm outline-none dark:border-pink-900/40"
                    >
                      <option value="1m">Every 1 minute</option>
                      <option value="5m">Every 5 minutes</option>
                      <option value="15m">Every 15 minutes</option>
                      <option value="off">Manual Sync Only</option>
                    </select>
                  </div>

                  <div className="flex items-center justify-between py-2 border-t border-pink-100 dark:border-pink-900/30">
                    <span className="text-muted-foreground flex items-center gap-2">
                      <BellRing size={16} className="text-pink-500" /> Desktop & Toast Notifications
                    </span>
                    <input
                      type="checkbox"
                      checked={enableNotifications}
                      onChange={(e) => setEnableNotifications(e.target.checked)}
                      className="h-5 w-5 accent-pink-500 rounded cursor-pointer"
                    />
                  </div>
                </div>
              </div>

              <button
                onClick={handleSaveSettings}
                className="w-full rounded-2xl bg-gradient-to-r from-pink-500 to-purple-500 py-3.5 text-sm font-semibold text-white shadow-md hover:scale-[1.01] transition-all"
              >
                Save Platform Preferences
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
