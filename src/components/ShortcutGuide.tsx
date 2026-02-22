import React, { useState } from "react";
import { HelpCircle, Keyboard, Settings2, Info, Monitor, Zap } from "lucide-react";

const COMMON_SHORTCUTS = [
  { key: "Super + E", desc: "Open File Explorer" },
  { key: "Super + L", desc: "Lock Screen" },
  { key: "Super + D", desc: "Show Desktop" },
  { key: "Super + Tab", desc: "Task View" },
  { key: "Alt + Tab", desc: "Switch Apps" },
  { key: "Ctrl + Shift + Esc", desc: "Task Manager" },
];

export default function ShortcutGuide() {
  return (
    <div className="space-y-8">
      <section>
        <h1 className="text-3xl font-bold mb-2">Shortcut Guide</h1>
        <p className="text-gray-400">Shows a guide of available shortcuts for the current window and system.</p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="gtk-card p-8 bg-[#111] border-2 border-mint-primary/20 relative overflow-hidden min-h-[400px]">
            <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-mint-primary/20 text-mint-primary px-4 py-1 rounded-full text-xs font-bold border border-mint-primary/30">
              PREVIEW MODE
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
              {COMMON_SHORTCUTS.map((s, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5 hover:border-mint-primary/30 transition-all group">
                  <span className="text-sm text-gray-300 group-hover:text-white">{s.desc}</span>
                  <kbd className="px-2 py-1 bg-[#1a1a1a] rounded border border-white/10 text-xs font-mono text-mint-primary">{s.key}</kbd>
                </div>
              ))}
            </div>

            <div className="mt-12 p-6 bg-white/5 rounded-2xl border border-white/5 flex items-center gap-6">
              <div className="w-16 h-16 bg-mint-primary rounded-2xl flex items-center justify-center text-white shadow-lg shadow-mint-primary/20">
                <Zap size={32} />
              </div>
              <div>
                <h4 className="font-bold text-lg">Hold the Super key</h4>
                <p className="text-sm text-gray-500">The guide appears when you hold the Super key for more than 1 second.</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="gtk-card p-6 flex items-center gap-4">
              <div className="p-3 bg-mint-primary/10 rounded-lg text-mint-primary">
                <Monitor size={24} />
              </div>
              <div>
                <h4 className="font-bold text-sm">Window Snapping</h4>
                <p className="text-xs text-gray-500">Guide for window management</p>
              </div>
            </div>
            <div className="gtk-card p-6 flex items-center gap-4">
              <div className="p-3 bg-blue-500/10 rounded-lg text-blue-500">
                <Keyboard size={24} />
              </div>
              <div>
                <h4 className="font-bold text-sm">App Shortcuts</h4>
                <p className="text-xs text-gray-500">Context-aware app shortcuts</p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="gtk-card p-6 space-y-6">
            <h3 className="font-bold border-b border-white/5 pb-2 flex items-center gap-2">
              <Settings2 size={18} className="text-mint-primary" />
              Guide Settings
            </h3>
            <div className="space-y-4">
              <div className="space-y-2">
                <p className="text-xs text-gray-500 uppercase font-bold">Press Duration (ms)</p>
                <div className="flex justify-between">
                  <span className="text-xs text-gray-500">900ms</span>
                  <span className="text-xs font-bold text-mint-primary">1000ms</span>
                </div>
                <input type="range" className="w-full accent-mint-primary" min="500" max="2000" defaultValue="1000" />
              </div>

              <div className="space-y-2">
                <p className="text-xs text-gray-500 uppercase font-bold">Background Opacity</p>
                <input type="range" className="w-full accent-mint-primary" min="0" max="100" defaultValue="90" />
              </div>

              <div className="pt-4 space-y-3">
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input type="checkbox" defaultChecked className="w-4 h-4 rounded accent-mint-primary" />
                  <span className="text-sm text-gray-300">Show on all monitors</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input type="checkbox" defaultChecked className="w-4 h-4 rounded accent-mint-primary" />
                  <span className="text-sm text-gray-300">Include taskbar shortcuts</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input type="checkbox" className="w-4 h-4 rounded accent-mint-primary" />
                  <span className="text-sm text-gray-300">Disable when game mode active</span>
                </label>
              </div>
            </div>
          </div>

          <div className="gtk-card p-4 bg-mint-primary/5 border-mint-primary/20">
            <div className="flex gap-3">
              <Info size={20} className="text-mint-primary shrink-0" />
              <p className="text-xs text-gray-400 leading-relaxed">
                <strong>Note:</strong> Shortcut Guide works best on X11. On Wayland, global key state monitoring may be restricted by the compositor.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
