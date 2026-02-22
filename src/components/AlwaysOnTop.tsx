import React, { useState } from "react";
import { Zap, Monitor, Settings2, Shield, X, Plus } from "lucide-react";

export default function AlwaysOnTop() {
  const [activeWindows, setActiveWindows] = useState([
    { id: "1", title: "Firefox - YouTube", icon: "??", pinned: true },
    { id: "2", title: "Terminal", icon: "??", pinned: true },
  ]);

  return (
    <div className="space-y-8">
      <section>
        <h1 className="text-3xl font-bold mb-2">Always On Top</h1>
        <p className="text-gray-400">Keep any window on top of all other windows with a quick shortcut.</p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="gtk-card p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <Monitor size={20} className="text-mint-primary" />
                Pinned Windows
              </h3>
              <button className="gtk-button-primary flex items-center gap-2 text-sm">
                <Plus size={16} />
                Pin Current Window
              </button>
            </div>

            <div className="space-y-3">
              {activeWindows.length > 0 ? (
                activeWindows.map((win) => (
                  <div key={win.id} className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/5 group">
                    <div className="flex items-center gap-4">
                      <div className="w-8 h-8 bg-white/5 rounded flex items-center justify-center text-lg">
                        {win.icon}
                      </div>
                      <div>
                        <p className="font-medium text-sm">{win.title}</p>
                        <p className="text-xs text-mint-primary font-bold">PINNED</p>
                      </div>
                    </div>
                    <button className="p-2 text-gray-500 hover:text-red-400 hover:bg-red-400/10 rounded transition-all">
                      <X size={18} />
                    </button>
                  </div>
                ))
              ) : (
                <div className="p-12 text-center text-gray-600 italic border-2 border-dashed border-white/5 rounded-lg">
                  No windows are currently pinned on top.
                </div>
              )}
            </div>
          </div>

          <div className="gtk-card p-6">
            <h3 className="text-lg font-semibold mb-4">Visual Feedback</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-300">Show border around pinned window</span>
                  <input type="checkbox" defaultChecked className="w-4 h-4 rounded accent-mint-primary" />
                </div>
                <div className="space-y-2">
                  <p className="text-xs text-gray-500 uppercase font-bold">Border Color</p>
                  <div className="flex gap-2">
                    {["#87ad34", "#3b82f6", "#ef4444", "#f59e0b"].map(c => (
                      <button 
                        key={c} 
                        className="w-8 h-8 rounded-full border-2 border-white/10" 
                        style={{ backgroundColor: c }}
                      ></button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-300">Play sound when pinning</span>
                  <input type="checkbox" defaultChecked className="w-4 h-4 rounded accent-mint-primary" />
                </div>
                <div className="space-y-2">
                  <p className="text-xs text-gray-500 uppercase font-bold">Border Thickness</p>
                  <input type="range" className="w-full accent-mint-primary" min="1" max="10" defaultValue="3" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="gtk-card p-6 space-y-6">
            <h3 className="font-bold border-b border-white/5 pb-2 flex items-center gap-2">
              <Settings2 size={18} className="text-mint-primary" />
              Activation
            </h3>
            <div className="space-y-4">
              <div className="space-y-2">
                <p className="text-xs text-gray-500 uppercase font-bold">Activation Shortcut</p>
                <kbd className="w-full flex justify-center py-3 bg-[#1a1a1a] rounded border border-white/10 text-sm font-mono text-mint-primary">
                  Super + Ctrl + T
                </kbd>
                <button className="w-full gtk-button text-xs mt-2">Change Shortcut</button>
              </div>
              
              <div className="pt-4 space-y-3">
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input type="checkbox" defaultChecked className="w-4 h-4 rounded accent-mint-primary" />
                  <span className="text-sm text-gray-300">Exclude full-screen windows</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input type="checkbox" className="w-4 h-4 rounded accent-mint-primary" />
                  <span className="text-sm text-gray-300">Do not activate in Game Mode</span>
                </label>
              </div>
            </div>
          </div>

          <div className="gtk-card p-4 bg-purple-500/5 border-purple-500/20">
            <div className="flex gap-3">
              <Shield size={20} className="text-purple-400 shrink-0" />
              <p className="text-xs text-purple-200/80 leading-relaxed">
                <strong>Security:</strong> Always On Top requires permissions to manage window layering. On Wayland, this may require a specific compositor extension.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
