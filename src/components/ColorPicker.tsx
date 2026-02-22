import React, { useState } from "react";
import { motion } from "motion/react";
import { Pipette, Copy, Check, History, Palette } from "lucide-react";

export default function ColorPicker() {
  const [color, setColor] = useState("#87ad34");
  const [copied, setCopied] = useState(false);
  const [history, setHistory] = useState(["#87ad34", "#2d2d2d", "#1a1a1a", "#ffffff", "#4ade80"]);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <section className="text-center">
        <h1 className="text-3xl font-bold mb-2">Color Picker</h1>
        <p className="text-gray-400">Pick colors from your screen and manage your palette.</p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="gtk-card p-8 flex flex-col items-center justify-center gap-6">
            <div 
              className="w-32 h-32 rounded-2xl shadow-2xl border-4 border-white/10"
              style={{ backgroundColor: color }}
            ></div>
            
            <div className="w-full space-y-4">
              <div className="flex items-center gap-2">
                <div className="flex-1 bg-[#252525] p-3 rounded-lg border border-white/5 font-mono text-center relative">
                  {color.toUpperCase()}
                  <button 
                    onClick={() => copyToClipboard(color)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 hover:bg-white/5 rounded transition-colors text-gray-400"
                  >
                    {copied ? <Check size={16} className="text-green-500" /> : <Copy size={16} />}
                  </button>
                </div>
              </div>
              
              <button className="w-full gtk-button-primary flex items-center justify-center gap-2 py-3">
                <Pipette size={20} />
                Pick Color (Super + Shift + C)
              </button>
            </div>
          </div>

          <div className="gtk-card p-6">
            <h3 className="font-bold mb-4 flex items-center gap-2">
              <History size={18} className="text-mint-primary" />
              History
            </h3>
            <div className="flex flex-wrap gap-3">
              {history.map((h, i) => (
                <button
                  key={i}
                  onClick={() => setColor(h)}
                  className="w-10 h-10 rounded-lg border border-white/10 hover:scale-110 transition-transform shadow-lg"
                  style={{ backgroundColor: h }}
                  title={h}
                ></button>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="gtk-card p-6 space-y-6">
            <h3 className="font-bold mb-4 flex items-center gap-2">
              <Palette size={18} className="text-mint-primary" />
              Formats
            </h3>
            
            <div className="space-y-3">
              {[
                { label: "HEX", value: color.toUpperCase() },
                { label: "RGB", value: "rgb(135, 173, 52)" },
                { label: "HSL", value: "hsl(79, 54%, 44%)" },
                { label: "CMYK", value: "22%, 0%, 70%, 32%" },
              ].map((format) => (
                <div key={format.label} className="flex items-center justify-between p-3 bg-white/5 rounded-lg group">
                  <div>
                    <p className="text-[10px] font-bold text-gray-500 uppercase">{format.label}</p>
                    <p className="text-sm font-mono">{format.value}</p>
                  </div>
                  <button 
                    onClick={() => copyToClipboard(format.value)}
                    className="p-2 opacity-0 group-hover:opacity-100 hover:bg-white/10 rounded transition-all"
                  >
                    <Copy size={14} className="text-gray-400" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="gtk-card p-6">
            <h3 className="font-bold mb-4">Settings</h3>
            <div className="space-y-4">
              <label className="flex items-center justify-between cursor-pointer group">
                <span className="text-sm text-gray-300">Show color name</span>
                <input type="checkbox" defaultChecked className="w-4 h-4 rounded accent-mint-primary" />
              </label>
              <label className="flex items-center justify-between cursor-pointer group">
                <span className="text-sm text-gray-300">Copy to clipboard on pick</span>
                <input type="checkbox" defaultChecked className="w-4 h-4 rounded accent-mint-primary" />
              </label>
              <div className="space-y-2">
                <p className="text-sm text-gray-300">Default format</p>
                <select className="w-full bg-[#252525] border border-white/10 rounded p-2 text-sm outline-none">
                  <option>HEX</option>
                  <option>RGB</option>
                  <option>HSL</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
