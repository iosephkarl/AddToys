import React, { useState } from "react";
import { Keyboard, Plus, Trash2, Edit2, Save, X } from "lucide-react";

interface Remapping {
  id: string;
  original: string;
  mapped: string;
}

export default function KeyboardManager() {
  const [remappings, setRemappings] = useState<Remapping[]>([
    { id: "1", original: "Caps Lock", mapped: "Escape" },
    { id: "2", original: "Alt (Right)", mapped: "Compose" },
  ]);

  const [isAdding, setIsAdding] = useState(false);
  const [newOriginal, setNewOriginal] = useState("");
  const [newMapped, setNewMapped] = useState("");

  const addRemapping = () => {
    if (newOriginal && newMapped) {
      setRemappings([...remappings, { id: Date.now().toString(), original: newOriginal, mapped: newMapped }]);
      setNewOriginal("");
      setNewMapped("");
      setIsAdding(false);
    }
  };

  const removeRemapping = (id: string) => {
    setRemappings(remappings.filter(r => r.id !== id));
  };

  return (
    <div className="space-y-8">
      <section>
        <h1 className="text-3xl font-bold mb-2">Keyboard Manager</h1>
        <p className="text-gray-400">Reconfigure your keyboard by remapping keys and shortcuts.</p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="gtk-card p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <Keyboard size={20} className="text-mint-primary" />
                Key Remappings
              </h3>
              <button 
                onClick={() => setIsAdding(true)}
                className="gtk-button-primary flex items-center gap-2 text-sm"
              >
                <Plus size={16} />
                Add Remapping
              </button>
            </div>

            <div className="space-y-3">
              {remappings.map((remap) => (
                <div key={remap.id} className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/5 group">
                  <div className="flex items-center gap-8">
                    <div className="flex flex-col">
                      <span className="text-xs text-gray-500 uppercase font-bold">Original Key</span>
                      <kbd className="px-3 py-1 bg-[#1a1a1a] rounded border border-white/10 text-sm font-mono">{remap.original}</kbd>
                    </div>
                    <div className="text-mint-primary font-bold">?</div>
                    <div className="flex flex-col">
                      <span className="text-xs text-gray-500 uppercase font-bold">Mapped To</span>
                      <kbd className="px-3 py-1 bg-[#1a1a1a] rounded border border-white/10 text-sm font-mono">{remap.mapped}</kbd>
                    </div>
                  </div>
                  <button 
                    onClick={() => removeRemapping(remap.id)}
                    className="p-2 text-gray-500 hover:text-red-400 hover:bg-red-400/10 rounded transition-all opacity-0 group-hover:opacity-100"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}

              {isAdding && (
                <div className="p-4 bg-mint-primary/5 rounded-lg border border-mint-primary/30 space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-gray-400 uppercase">Original Key</label>
                      <input 
                        type="text" 
                        placeholder="Press a key..."
                        className="gtk-input"
                        value={newOriginal}
                        onChange={(e) => setNewOriginal(e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-gray-400 uppercase">New Key</label>
                      <input 
                        type="text" 
                        placeholder="Press a key..."
                        className="gtk-input"
                        value={newMapped}
                        onChange={(e) => setNewMapped(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="flex justify-end gap-2">
                    <button onClick={() => setIsAdding(false)} className="gtk-button text-sm">Cancel</button>
                    <button onClick={addRemapping} className="gtk-button-primary text-sm">Save Remapping</button>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="gtk-card p-6">
            <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
              <Keyboard size={20} className="text-mint-primary" />
              Shortcut Remappings
            </h3>
            <p className="text-sm text-gray-500 mb-4">Remap system-wide shortcuts to your preferred combinations.</p>
            <button className="w-full py-4 border-2 border-dashed border-white/10 rounded-lg text-gray-500 hover:bg-white/5 hover:border-mint-primary/30 transition-all flex items-center justify-center gap-2">
              <Plus size={20} />
              Add Shortcut Remapping
            </button>
          </div>
        </div>

        <div className="space-y-6">
          <div className="gtk-card p-6 space-y-6">
            <h3 className="font-bold border-b border-white/5 pb-2">Configuration</h3>
            <div className="space-y-4">
              <label className="flex items-center justify-between cursor-pointer group">
                <span className="text-sm text-gray-300">Enable Keyboard Manager</span>
                <input type="checkbox" defaultChecked className="w-4 h-4 rounded accent-mint-primary" />
              </label>
              <div className="pt-4 border-t border-white/5">
                <p className="text-xs text-gray-500 mb-2">Active Profile</p>
                <select className="w-full bg-[#252525] border border-white/10 rounded p-2 text-sm outline-none">
                  <option>Default Profile</option>
                  <option>Gaming Mode</option>
                  <option>Coding Mode</option>
                </select>
              </div>
            </div>
          </div>

          <div className="gtk-card p-4 bg-mint-primary/5 border-mint-primary/20">
            <p className="text-xs text-gray-400 leading-relaxed">
              <strong>Note:</strong> Keyboard remapping works at the X11/Wayland level. Some system-level shortcuts may require root privileges to override.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
