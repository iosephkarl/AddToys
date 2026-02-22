import React, { useState } from "react";
import { motion } from "motion/react";
import { Layout, Grid, Columns, Rows, Maximize, Plus } from "lucide-react";

const LAYOUTS = [
  { id: "columns", name: "Columns", icon: Columns, zones: 3 },
  { id: "rows", name: "Rows", icon: Rows, zones: 3 },
  { id: "grid", name: "Grid", icon: Grid, zones: 4 },
  { id: "priority", name: "Priority Grid", icon: Layout, zones: 3 },
];

export default function AddZones() {
  const [selectedLayout, setSelectedLayout] = useState("grid");

  return (
    <div className="space-y-8">
      <section>
        <h1 className="text-3xl font-bold mb-2">OpenZones</h1>
        <p className="text-gray-400">Create window layouts to help make multi-tasking easy.</p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="gtk-card p-6 aspect-video relative overflow-hidden bg-[#111] border-2 border-mint-primary/20">
            {/* Layout Preview */}
            <div className="absolute inset-4 grid gap-2" style={{
              gridTemplateColumns: selectedLayout === "columns" ? "1fr 1fr 1fr" : 
                                  selectedLayout === "grid" ? "1fr 1fr" : 
                                  selectedLayout === "priority" ? "2fr 1fr" : "1fr",
              gridTemplateRows: selectedLayout === "rows" ? "1fr 1fr 1fr" : 
                               selectedLayout === "grid" ? "1fr 1fr" : 
                               selectedLayout === "priority" ? "1fr" : "1fr"
            }}>
              {selectedLayout === "priority" ? (
                <>
                  <div className="bg-mint-primary/10 border-2 border-dashed border-mint-primary/40 rounded-lg flex items-center justify-center text-mint-primary font-bold text-2xl">1</div>
                  <div className="grid gap-2">
                    <div className="bg-mint-primary/10 border-2 border-dashed border-mint-primary/40 rounded-lg flex items-center justify-center text-mint-primary font-bold text-xl">2</div>
                    <div className="bg-mint-primary/10 border-2 border-dashed border-mint-primary/40 rounded-lg flex items-center justify-center text-mint-primary font-bold text-xl">3</div>
                  </div>
                </>
              ) : Array.from({ length: selectedLayout === "grid" ? 4 : 3 }).map((_, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-mint-primary/10 border-2 border-dashed border-mint-primary/40 rounded-lg flex items-center justify-center text-mint-primary font-bold text-2xl"
                >
                  {i + 1}
                </motion.div>
              ))}
            </div>
            
            <div className="absolute bottom-4 right-4 flex gap-2">
              <button className="gtk-button-primary text-xs">Apply Layout</button>
              <button className="gtk-button text-xs">Edit Layout</button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {LAYOUTS.map((layout) => (
              <button
                key={layout.id}
                onClick={() => setSelectedLayout(layout.id)}
                className={`gtk-card p-4 flex flex-col items-center gap-2 transition-all ${
                  selectedLayout === layout.id ? "border-mint-primary bg-mint-primary/5" : "hover:bg-white/5"
                }`}
              >
                <layout.icon size={24} className={selectedLayout === layout.id ? "text-mint-primary" : "text-gray-400"} />
                <span className="text-xs font-medium">{layout.name}</span>
              </button>
            ))}
            <button className="gtk-card p-4 flex flex-col items-center gap-2 border-dashed hover:bg-white/5">
              <Plus size={24} className="text-gray-500" />
              <span className="text-xs font-medium text-gray-500">Create New</span>
            </button>
          </div>
        </div>

        <div className="space-y-6">
          <div className="gtk-card p-6 space-y-6">
            <h3 className="font-bold border-b border-white/5 pb-2">Settings</h3>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">Zone Opacity</p>
                  <p className="text-xs text-gray-500">Transparency of zones</p>
                </div>
                <span className="text-xs font-bold text-mint-primary">50%</span>
              </div>
              <input type="range" className="w-full accent-mint-primary" />

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">Space Around Zones</p>
                  <p className="text-xs text-gray-500">Gap between windows</p>
                </div>
                <span className="text-xs font-bold text-mint-primary">8px</span>
              </div>
              <input type="range" className="w-full accent-mint-primary" />

              <div className="pt-4 space-y-3">
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input type="checkbox" defaultChecked className="w-4 h-4 rounded accent-mint-primary" />
                  <span className="text-sm text-gray-300 group-hover:text-white transition-colors">Hold Shift to activate zones</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input type="checkbox" className="w-4 h-4 rounded accent-mint-primary" />
                  <span className="text-sm text-gray-300 group-hover:text-white transition-colors">Override Super Snap</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input type="checkbox" defaultChecked className="w-4 h-4 rounded accent-mint-primary" />
                  <span className="text-sm text-gray-300 group-hover:text-white transition-colors">Flash zones on layout change</span>
                </label>
              </div>
            </div>
          </div>

          <div className="gtk-card p-4 bg-blue-500/5 border-blue-500/20">
            <div className="flex gap-3">
              <Maximize size={20} className="text-blue-400 shrink-0" />
              <p className="text-xs text-blue-200/80 leading-relaxed">
                <strong>Pro Tip:</strong> You can use <kbd className="px-1 bg-white/10 rounded">Super + Arrow Keys</kbd> to quickly snap windows into your defined zones.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
