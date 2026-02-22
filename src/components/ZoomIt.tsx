import React, { useState } from "react";
import { ZoomIn, MousePointer2, Settings2, PenTool, Clock, Monitor } from "lucide-react";

export default function ZoomIt() {
  const [zoomLevel, setZoomLevel] = useState(2.0);

  return (
    <div className="space-y-8">
      <section>
        <h1 className="text-3xl font-bold mb-2">ZoomIt</h1>
        <p className="text-gray-400">Screen zoom and annotation tool for technical presentations and demos.</p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="gtk-card p-1 relative overflow-hidden bg-black aspect-video rounded-xl group">
            <div className="absolute inset-0 flex items-center justify-center">
              <img 
                src="https://picsum.photos/seed/linux/1280/720" 
                alt="Desktop Preview" 
                className="w-full h-full object-cover opacity-50 transition-transform duration-300 group-hover:scale-[2]"
                style={{ transformOrigin: "center" }}
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-32 h-32 border-2 border-mint-primary rounded-lg shadow-[0_0_0_9999px_rgba(0,0,0,0.5)] flex items-center justify-center">
                <ZoomIn size={24} className="text-mint-primary" />
              </div>
            </div>
            <div className="absolute bottom-4 left-4 bg-black/80 backdrop-blur px-3 py-1.5 rounded-lg text-xs font-mono text-mint-primary border border-mint-primary/20">
              ZOOM: {zoomLevel.toFixed(1)}x
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="gtk-card p-6 flex items-center gap-4">
              <div className="p-3 bg-mint-primary/10 rounded-lg text-mint-primary">
                <PenTool size={24} />
              </div>
              <div>
                <h4 className="font-bold text-sm">Draw Mode</h4>
                <p className="text-xs text-gray-500">Draw on screen while zoomed</p>
              </div>
              <div className="ml-auto">
                <kbd className="px-2 py-1 bg-white/5 rounded text-[10px] font-mono">Ctrl + 2</kbd>
              </div>
            </div>
            <div className="gtk-card p-6 flex items-center gap-4">
              <div className="p-3 bg-blue-500/10 rounded-lg text-blue-500">
                <Clock size={24} />
              </div>
              <div>
                <h4 className="font-bold text-sm">Break Timer</h4>
                <p className="text-xs text-gray-500">Full screen countdown timer</p>
              </div>
              <div className="ml-auto">
                <kbd className="px-2 py-1 bg-white/5 rounded text-[10px] font-mono">Ctrl + 3</kbd>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="gtk-card p-6 space-y-6">
            <h3 className="font-bold border-b border-white/5 pb-2 flex items-center gap-2">
              <Settings2 size={18} className="text-mint-primary" />
              Zoom Settings
            </h3>
            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <p className="text-xs text-gray-500 uppercase font-bold">Default Zoom Level</p>
                  <span className="text-xs font-bold text-mint-primary">{zoomLevel.toFixed(1)}x</span>
                </div>
                <input 
                  type="range" 
                  min="1" 
                  max="4" 
                  step="0.1" 
                  value={zoomLevel} 
                  onChange={(e) => setZoomLevel(parseFloat(e.target.value))}
                  className="w-full accent-mint-primary" 
                />
              </div>

              <div className="space-y-2">
                <p className="text-xs text-gray-500 uppercase font-bold">Zoom Shortcut</p>
                <kbd className="w-full flex justify-center py-3 bg-[#1a1a1a] rounded border border-white/10 text-sm font-mono text-mint-primary">
                  Ctrl + 1
                </kbd>
              </div>

              <div className="pt-4 space-y-3">
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input type="checkbox" defaultChecked className="w-4 h-4 rounded accent-mint-primary" />
                  <span className="text-sm text-gray-300">Animate zoom transition</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input type="checkbox" defaultChecked className="w-4 h-4 rounded accent-mint-primary" />
                  <span className="text-sm text-gray-300">Show cursor while zoomed</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input type="checkbox" className="w-4 h-4 rounded accent-mint-primary" />
                  <span className="text-sm text-gray-300">Follow mouse focus</span>
                </label>
              </div>
            </div>
          </div>

          <div className="gtk-card p-4 bg-blue-500/5 border-blue-500/20">
            <div className="flex gap-3">
              <Monitor size={20} className="text-blue-400 shrink-0" />
              <p className="text-xs text-gray-400 leading-relaxed">
                <strong>Presentation Tip:</strong> Use the <kbd className="px-1 bg-white/10 rounded">W</kbd> key for a white background and <kbd className="px-1 bg-white/10 rounded">K</kbd> for a black background while in Draw mode.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
