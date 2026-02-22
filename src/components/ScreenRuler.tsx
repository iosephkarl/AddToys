import React, { useState } from "react";
import { Ruler, MousePointer2, Settings2, Crosshair, Move, Maximize } from "lucide-react";

export default function ScreenRuler() {
  const [activeTool, setActiveTool] = useState("bounds");

  return (
    <div className="space-y-8">
      <section>
        <h1 className="text-3xl font-bold mb-2">Screen Ruler</h1>
        <p className="text-gray-400">Measure pixels on your screen with ease using various measurement tools.</p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="gtk-card p-12 flex flex-col items-center justify-center bg-[#111] border-2 border-mint-primary/20 relative overflow-hidden aspect-video">
            <div className="absolute inset-0 opacity-20" style={{
              backgroundImage: "radial-gradient(#87ad34 1px, transparent 1px)",
              backgroundSize: "20px 20px"
            }}></div>
            
            {activeTool === "bounds" && (
              <div className="w-64 h-40 border-2 border-mint-primary bg-mint-primary/10 relative flex items-center justify-center">
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-mint-primary text-white text-[10px] px-2 py-0.5 rounded font-bold">256 px</div>
                <div className="absolute -left-12 top-1/2 -translate-y-1/2 bg-mint-primary text-white text-[10px] px-2 py-0.5 rounded font-bold rotate-90">160 px</div>
                <div className="w-4 h-4 bg-mint-primary absolute -bottom-2 -right-2 rounded-full cursor-nwse-resize"></div>
              </div>
            )}

            {activeTool === "cross" && (
              <div className="w-full h-full relative">
                <div className="absolute top-1/2 left-0 w-full h-0.5 bg-mint-primary/50"></div>
                <div className="absolute top-0 left-1/2 w-0.5 h-full bg-mint-primary/50"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-2 bg-mint-primary text-white text-xs rounded font-mono">
                  X: 960, Y: 540
                </div>
              </div>
            )}

            <div className="absolute bottom-6 flex gap-4">
              <button 
                onClick={() => setActiveTool("bounds")}
                className={`p-4 rounded-xl transition-all ${activeTool === "bounds" ? "bg-mint-primary text-white scale-110 shadow-lg" : "bg-white/5 text-gray-400 hover:bg-white/10"}`}
              >
                <Maximize size={24} />
              </button>
              <button 
                onClick={() => setActiveTool("cross")}
                className={`p-4 rounded-xl transition-all ${activeTool === "cross" ? "bg-mint-primary text-white scale-110 shadow-lg" : "bg-white/5 text-gray-400 hover:bg-white/10"}`}
              >
                <Crosshair size={24} />
              </button>
              <button 
                onClick={() => setActiveTool("distance")}
                className={`p-4 rounded-xl transition-all ${activeTool === "distance" ? "bg-mint-primary text-white scale-110 shadow-lg" : "bg-white/5 text-gray-400 hover:bg-white/10"}`}
              >
                <Move size={24} />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="gtk-card p-4 text-center">
              <p className="text-xs text-gray-500 uppercase font-bold mb-1">Width</p>
              <p className="text-2xl font-mono text-mint-primary">256 px</p>
            </div>
            <div className="gtk-card p-4 text-center">
              <p className="text-xs text-gray-500 uppercase font-bold mb-1">Height</p>
              <p className="text-2xl font-mono text-mint-primary">160 px</p>
            </div>
            <div className="gtk-card p-4 text-center">
              <p className="text-xs text-gray-500 uppercase font-bold mb-1">Area</p>
              <p className="text-2xl font-mono text-mint-primary">40,960 px²</p>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="gtk-card p-6 space-y-6">
            <h3 className="font-bold border-b border-white/5 pb-2 flex items-center gap-2">
              <Settings2 size={18} className="text-mint-primary" />
              Ruler Settings
            </h3>
            <div className="space-y-4">
              <div className="space-y-2">
                <p className="text-xs text-gray-500 uppercase font-bold">Activation Shortcut</p>
                <kbd className="w-full flex justify-center py-3 bg-[#1a1a1a] rounded border border-white/10 text-sm font-mono text-mint-primary">
                  Super + Shift + M
                </kbd>
              </div>
              <div className="space-y-2">
                <p className="text-xs text-gray-500 uppercase font-bold">Line Color</p>
                <div className="flex gap-2">
                  {["#87ad34", "#ef4444", "#ffffff"].map(c => (
                    <button key={c} className="w-6 h-6 rounded-full border border-white/10" style={{ backgroundColor: c }}></button>
                  ))}
                </div>
              </div>
              <div className="pt-4 space-y-3">
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input type="checkbox" defaultChecked className="w-4 h-4 rounded accent-mint-primary" />
                  <span className="text-sm text-gray-300">Continuous measurement</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input type="checkbox" defaultChecked className="w-4 h-4 rounded accent-mint-primary" />
                  <span className="text-sm text-gray-300">Show pixel grid</span>
                </label>
              </div>
            </div>
          </div>

          <div className="gtk-card p-4 bg-mint-primary/5 border-mint-primary/20">
            <div className="flex gap-3">
              <MousePointer2 size={20} className="text-mint-primary shrink-0" />
              <p className="text-xs text-gray-400 leading-relaxed">
                <strong>Usage:</strong> Click and drag to measure an area. Use <kbd className="px-1 bg-white/10 rounded">Esc</kbd> to exit measurement mode.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
