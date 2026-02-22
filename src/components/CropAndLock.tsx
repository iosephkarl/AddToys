import React, { useState } from "react";
import { Crop, Monitor, Settings2, Info, Maximize, Layout, Lock } from "lucide-react";

export default function CropAndLock() {
  const [activeMode, setActiveMode] = useState("thumbnail");

  return (
    <div className="space-y-8">
      <section>
        <h1 className="text-3xl font-bold mb-2">Crop and Lock</h1>
        <p className="text-gray-400">Crop a window and lock it into a specific area, creating a "live" view of a portion of an application.</p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="gtk-card p-12 bg-[#111] border-2 border-mint-primary/20 flex flex-col items-center justify-center min-h-[400px] relative overflow-hidden rounded-2xl">
            <div className="absolute inset-0 opacity-30">
              <img 
                src="https://picsum.photos/seed/app/1280/720" 
                alt="App Preview" 
                className="w-full h-full object-cover blur-sm"
                referrerPolicy="no-referrer"
              />
            </div>
            
            <div className="relative w-80 h-48 border-4 border-mint-primary rounded-xl shadow-2xl shadow-mint-primary/20 bg-black overflow-hidden group">
              <img 
                src="https://picsum.photos/seed/app/1280/720" 
                alt="Cropped Area" 
                className="w-[200%] h-[200%] object-cover -translate-x-1/4 -translate-y-1/4"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="p-1 bg-mint-primary text-white rounded cursor-move"><Maximize size={12} /></div>
                <div className="p-1 bg-mint-primary text-white rounded cursor-pointer"><Lock size={12} /></div>
              </div>
              <div className="absolute bottom-2 left-2 bg-mint-primary text-white text-[10px] font-bold px-2 py-0.5 rounded">
                LIVE VIEW
              </div>
            </div>

            <div className="absolute bottom-8 flex gap-4">
              <button 
                onClick={() => setActiveMode("thumbnail")}
                className={`flex flex-col items-center gap-2 p-4 rounded-2xl transition-all ${activeMode === "thumbnail" ? "bg-mint-primary text-white scale-110 shadow-lg" : "bg-white/5 text-gray-400 hover:bg-white/10"}`}
              >
                <Layout size={24} />
                <span className="text-[10px] font-bold uppercase">Thumbnail</span>
              </button>
              <button 
                onClick={() => setActiveMode("reparent")}
                className={`flex flex-col items-center gap-2 p-4 rounded-2xl transition-all ${activeMode === "reparent" ? "bg-mint-primary text-white scale-110 shadow-lg" : "bg-white/5 text-gray-400 hover:bg-white/10"}`}
              >
                <Monitor size={24} />
                <span className="text-[10px] font-bold uppercase">Reparent</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="gtk-card p-6 space-y-2">
              <div className="flex items-center gap-3 text-mint-primary mb-2">
                <Layout size={20} />
                <h4 className="font-bold">Thumbnail Mode</h4>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed">
                Creates a non-interactive live preview of the cropped area. Perfect for monitoring progress bars or status indicators.
              </p>
              <div className="pt-2">
                <kbd className="px-2 py-1 bg-white/5 rounded text-[10px] font-mono text-gray-400">Super + Ctrl + Shift + T</kbd>
              </div>
            </div>
            <div className="gtk-card p-6 space-y-2">
              <div className="flex items-center gap-3 text-blue-400 mb-2">
                <Monitor size={20} />
                <h4 className="font-bold">Reparent Mode</h4>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed">
                Creates an interactive window of the cropped area. Allows you to interact with the application within the crop.
              </p>
              <div className="pt-2">
                <kbd className="px-2 py-1 bg-white/5 rounded text-[10px] font-mono text-gray-400">Super + Ctrl + Shift + R</kbd>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="gtk-card p-6 space-y-6">
            <h3 className="font-bold border-b border-white/5 pb-2 flex items-center gap-2">
              <Settings2 size={18} className="text-mint-primary" />
              Crop Settings
            </h3>
            <div className="space-y-4">
              <div className="space-y-2">
                <p className="text-xs text-gray-500 uppercase font-bold">Default Window State</p>
                <select className="w-full bg-[#252525] border border-white/10 rounded p-2 text-sm outline-none">
                  <option>Normal</option>
                  <option>Always on Top</option>
                  <option>Borderless</option>
                </select>
              </div>

              <div className="pt-4 space-y-3">
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input type="checkbox" defaultChecked className="w-4 h-4 rounded accent-mint-primary" />
                  <span className="text-sm text-gray-300">Keep aspect ratio</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input type="checkbox" defaultChecked className="w-4 h-4 rounded accent-mint-primary" />
                  <span className="text-sm text-gray-300">Show crop border</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input type="checkbox" className="w-4 h-4 rounded accent-mint-primary" />
                  <span className="text-sm text-gray-300">Auto-hide original window</span>
                </label>
              </div>
            </div>
          </div>

          <div className="gtk-card p-4 bg-blue-500/5 border-blue-500/20">
            <div className="flex gap-3">
              <Info size={20} className="text-blue-400 shrink-0" />
              <p className="text-xs text-gray-400 leading-relaxed">
                <strong>Note:</strong> Crop and Lock requires a compositor that supports window reparenting or sub-surface redirection. Works best on X11.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
