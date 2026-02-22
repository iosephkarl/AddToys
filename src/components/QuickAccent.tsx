import React, { useState } from "react";
import { ALargeSmall, Keyboard, Settings2, Info, Languages, Type } from "lucide-react";

const ACCENTS = [
  { char: "a", variants: ["à", "á", "â", "ã", "ä", "å", "æ"] },
  { char: "e", variants: ["è", "é", "ê", "ë"] },
  { char: "i", variants: ["ì", "í", "î", "ï"] },
  { char: "o", variants: ["ò", "ó", "ô", "õ", "ö", "ø"] },
  { char: "u", variants: ["ù", "ú", "û", "ü"] },
  { char: "c", variants: ["ç"] },
  { char: "n", variants: ["ñ"] },
];

export default function QuickAccent() {
  const [selectedChar, setSelectedChar] = useState(ACCENTS[0]);

  return (
    <div className="space-y-8">
      <section>
        <h1 className="text-3xl font-bold mb-2">Quick Accent</h1>
        <p className="text-gray-400">An alternative way to type accented characters by holding a key and pressing space or arrows.</p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="gtk-card p-12 bg-[#111] border-2 border-mint-primary/20 flex flex-col items-center justify-center min-h-[300px] relative">
            <div className="absolute top-4 right-4 flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full text-[10px] text-gray-500 font-bold">
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
              LISTENING FOR INPUT
            </div>

            <div className="flex flex-col items-center gap-8">
              <div className="flex items-center gap-4">
                <kbd className="w-20 h-20 bg-mint-primary text-white rounded-2xl flex items-center justify-center text-4xl font-bold shadow-xl shadow-mint-primary/20">
                  {selectedChar.char.toUpperCase()}
                </kbd>
                <div className="text-gray-600 text-2xl font-bold">+</div>
                <kbd className="px-6 py-4 bg-white/5 text-gray-300 rounded-2xl flex items-center justify-center text-xl font-bold border border-white/10">
                  SPACE
                </kbd>
              </div>

              <div className="flex gap-3 p-4 bg-white/5 rounded-2xl border border-white/5">
                {selectedChar.variants.map((v, i) => (
                  <div 
                    key={v} 
                    className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl font-bold transition-all ${i === 2 ? "bg-mint-primary text-white scale-110 shadow-lg" : "bg-[#1a1a1a] text-gray-500 border border-white/5"}`}
                  >
                    {v}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ACCENTS.slice(0, 4).map((acc) => (
              <button 
                key={acc.char}
                onClick={() => setSelectedChar(acc)}
                className={`gtk-card p-4 flex items-center justify-between transition-all ${selectedChar.char === acc.char ? "border-mint-primary bg-mint-primary/5" : "hover:bg-white/5"}`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-white/5 rounded flex items-center justify-center font-bold text-gray-300">
                    {acc.char.toUpperCase()}
                  </div>
                  <span className="text-sm text-gray-400">Variants: {acc.variants.length}</span>
                </div>
                <div className="flex gap-1">
                  {acc.variants.slice(0, 3).map(v => (
                    <span key={v} className="text-xs text-mint-primary font-mono">{v}</span>
                  ))}
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="gtk-card p-6 space-y-6">
            <h3 className="font-bold border-b border-white/5 pb-2 flex items-center gap-2">
              <Settings2 size={18} className="text-mint-primary" />
              Accent Settings
            </h3>
            <div className="space-y-4">
              <div className="space-y-2">
                <p className="text-xs text-gray-500 uppercase font-bold">Toolbar Position</p>
                <select className="w-full bg-[#252525] border border-white/10 rounded p-2 text-sm outline-none">
                  <option>Top Center</option>
                  <option>Bottom Center</option>
                  <option>Follow Cursor</option>
                </select>
              </div>

              <div className="space-y-2">
                <p className="text-xs text-gray-500 uppercase font-bold">Character Set</p>
                <div className="flex items-center gap-2 p-2 bg-white/5 rounded border border-white/10">
                  <Languages size={16} className="text-gray-500" />
                  <span className="text-sm text-gray-300">Latin (Default)</span>
                </div>
              </div>

              <div className="pt-4 space-y-3">
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input type="checkbox" defaultChecked className="w-4 h-4 rounded accent-mint-primary" />
                  <span className="text-sm text-gray-300">Show toolbar</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input type="checkbox" defaultChecked className="w-4 h-4 rounded accent-mint-primary" />
                  <span className="text-sm text-gray-300">Play sound on selection</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input type="checkbox" className="w-4 h-4 rounded accent-mint-primary" />
                  <span className="text-sm text-gray-300">Use arrow keys for selection</span>
                </label>
              </div>
            </div>
          </div>

          <div className="gtk-card p-4 bg-mint-primary/5 border-mint-primary/20">
            <div className="flex gap-3">
              <Type size={20} className="text-mint-primary shrink-0" />
              <p className="text-xs text-gray-400 leading-relaxed">
                <strong>How to use:</strong> Hold the key for the character you want to accent, then press <kbd className="px-1 bg-white/10 rounded">Space</kbd> to cycle through variants.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
