import React from "react";
import { motion } from "motion/react";
import { 
  Cpu, 
  HardDrive, 
  Activity, 
  Clock, 
  Monitor, 
  ShieldCheck,
  ChevronRight,
  Clipboard
} from "lucide-react";
import { Module } from "../constants";

interface DashboardProps {
  systemInfo: any;
  modules: Module[];
  onNavigate: (id: string) => void;
}

export default function Dashboard({ systemInfo, modules, onNavigate }: DashboardProps) {
  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <section>
        <h1 className="text-3xl font-bold mb-2">Welcome to AddToys</h1>
        <p className="text-gray-500">Manage your Linux productivity tools from one central dashboard.</p>
      </section>

      {/* System Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="gtk-card p-4 flex items-center gap-4">
          <div className="p-3 bg-mint-primary/10 rounded-lg text-mint-primary">
            <Cpu size={24} />
          </div>
          <div>
            <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">CPU Usage</p>
            <p className="text-xl font-semibold">12.4%</p>
          </div>
        </div>
        <div className="gtk-card p-4 flex items-center gap-4">
          <div className="p-3 bg-blue-500/10 rounded-lg text-blue-500">
            <Activity size={24} />
          </div>
          <div>
            <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">Memory</p>
            <p className="text-xl font-semibold">4.2 GB / 32 GB</p>
          </div>
        </div>
        <div className="gtk-card p-4 flex items-center gap-4">
          <div className="p-3 bg-purple-500/10 rounded-lg text-purple-500">
            <Clock size={24} />
          </div>
          <div>
            <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">Uptime</p>
            <p className="text-xl font-semibold">{systemInfo?.uptime || "Loading..."}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Active Modules */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <Monitor size={20} className="text-mint-primary" />
            Active Modules
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {modules.filter(m => m.id !== "dashboard").map((module) => (
              <button
                key={module.id}
                onClick={() => onNavigate(module.id)}
                className="gtk-card p-4 text-left hover:border-mint-primary/50 transition-all group"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2 bg-black/5 dark:bg-white/5 rounded-lg text-gray-500 dark:text-gray-300 group-hover:text-mint-primary transition-colors">
                    <module.icon size={20} />
                  </div>
                  <ChevronRight size={16} className="text-gray-600 group-hover:text-mint-primary" />
                </div>
                <h4 className="font-medium mb-1">{module.name}</h4>
                <p className="text-xs text-gray-500 line-clamp-2">{module.description}</p>
              </button>
            ))}
          </div>
        </div>

        {/* System Info */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <ShieldCheck size={20} className="text-mint-primary" />
            System Information
          </h3>
          <div className="gtk-card p-6 space-y-4">
            <div className="space-y-1">
              <p className="text-xs text-gray-500 uppercase font-bold">Operating System</p>
              <p className="text-sm font-medium">{systemInfo?.os || "Loading..."}</p>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-gray-500 uppercase font-bold">Kernel Version</p>
              <p className="text-sm font-medium">{systemInfo?.kernel || "Loading..."}</p>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-gray-500 uppercase font-bold">Desktop Environment</p>
              <p className="text-sm font-medium">{systemInfo?.desktop || "Loading..."}</p>
            </div>
            <div className="pt-4 border-t border-[var(--border-main)]">
              <button className="w-full gtk-button text-sm flex items-center justify-center gap-2">
                Check for Updates
              </button>
            </div>
          </div>

          <h3 className="text-lg font-semibold flex items-center gap-2 mt-8">
            <Activity size={20} className="text-mint-primary" />
            Quick Actions
          </h3>
          <div className="gtk-card p-6 space-y-4">
            <button 
              onClick={() => window.dispatchEvent(new KeyboardEvent('keydown', { key: 'v', shiftKey: true, metaKey: true }))}
              className="w-full gtk-button-primary text-sm flex items-center justify-center gap-2 py-3"
            >
              <Clipboard size={18} />
              Open Clipboard History
            </button>
            <p className="text-[10px] text-gray-500 text-center italic">
              Shortcut: Super + Shift + V
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
