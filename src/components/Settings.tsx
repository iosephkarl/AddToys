import React from "react";
import { Module } from "../constants";
import { 
  Shield, 
  Moon, 
  Sun,
  Monitor, 
  Keyboard, 
  Bell, 
  Database,
  Github,
  ExternalLink,
  Zap,
  Languages,
  Layout,
  ChevronRight
} from "lucide-react";

import AddToysLogo from "./AddToysLogo";

interface SettingsProps {
  modules: Module[];
  setModules: (modules: Module[]) => void;
  sortMode: "alphabetical" | "custom";
  setSortMode: (mode: "alphabetical" | "custom") => void;
  customOrder: string[];
  setCustomOrder: (order: string[]) => void;
  theme: "dark" | "light" | "system";
  setTheme: (theme: "dark" | "light" | "system") => void;
  colorPalette: "mint" | "system";
  setColorPalette: (palette: "mint" | "system") => void;
  isTranslucent: boolean;
  setIsTranslucent: (isTranslucent: boolean) => void;
}

export default function Settings({ 
  modules, 
  setModules, 
  sortMode, 
  setSortMode, 
  customOrder, 
  setCustomOrder,
  theme,
  setTheme,
  colorPalette,
  setColorPalette,
  isTranslucent,
  setIsTranslucent
}: SettingsProps) {
  const toggleModule = (id: string) => {
    setModules(modules.map(m => 
      m.id === id ? { ...m, enabled: !m.enabled } : m
    ));
  };

  const moveModule = (id: string, direction: "up" | "down") => {
    const currentIndex = customOrder.indexOf(id);
    if (currentIndex === -1) return;

    const newOrder = [...customOrder];
    const targetIndex = direction === "up" ? currentIndex - 1 : currentIndex + 1;

    if (targetIndex >= 0 && targetIndex < newOrder.length) {
      [newOrder[currentIndex], newOrder[targetIndex]] = [newOrder[targetIndex], newOrder[currentIndex]];
      setCustomOrder(newOrder);
    }
  };

  const otherModules = modules.filter(m => m.id !== "dashboard");
  const alphabeticalModules = [...otherModules].sort((a, b) => a.name.localeCompare(b.name));
  const sortedCustomModules = [...otherModules].sort((a, b) => {
    const indexA = customOrder.indexOf(a.id);
    const indexB = customOrder.indexOf(b.id);
    return indexA - indexB;
  });

  return (
    <div className="max-w-4xl mx-auto space-y-12">
      <section>
        <h1 className="text-3xl font-bold mb-2">Settings</h1>
        <p className="text-gray-400">Configure AddToys and manage individual modules.</p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Menu Organization */}
          <section className="space-y-4">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <Layout size={20} className="text-mint-primary" />
              Menu Organization
            </h3>
            <div className="gtk-card p-6 space-y-6">
              <div className="space-y-4">
                <p className="text-sm font-medium">Tool Sorting Order</p>
                <div className="grid grid-cols-2 gap-4">
                  <button 
                    onClick={() => setSortMode("alphabetical")}
                    className={`p-4 rounded-xl border-2 transition-all text-left ${
                      sortMode === "alphabetical" 
                        ? "border-mint-primary bg-mint-primary/5" 
                        : "border-white/5 hover:bg-white/5"
                    }`}
                  >
                    <p className="font-bold text-sm mb-1">Alphabetical (A-Z)</p>
                    <p className="text-xs text-gray-500">Tools are sorted automatically by name.</p>
                  </button>
                  <button 
                    onClick={() => setSortMode("custom")}
                    className={`p-4 rounded-xl border-2 transition-all text-left ${
                      sortMode === "custom" 
                        ? "border-mint-primary bg-mint-primary/5" 
                        : "border-white/5 hover:bg-white/5"
                    }`}
                  >
                    <p className="font-bold text-sm mb-1">Custom Order</p>
                    <p className="text-xs text-gray-500">Manually arrange tools in your preferred order.</p>
                  </button>
                </div>
              </div>

              {sortMode === "custom" && (
                <div className="pt-4 border-t border-white/5 space-y-2">
                  <p className="text-xs font-bold text-gray-500 uppercase mb-4">Arrange Tools</p>
                  <div className="space-y-2">
                    {sortedCustomModules.map((module, index) => (
                      <div key={module.id} className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-white/5">
                        <div className="flex items-center gap-3">
                          <module.icon size={16} className="text-gray-500" />
                          <span className="text-sm font-medium">{module.name}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <button 
                            disabled={index === 0}
                            onClick={() => moveModule(module.id, "up")}
                            className="p-1.5 hover:bg-white/10 rounded disabled:opacity-20 transition-colors"
                          >
                            <ChevronRight size={14} className="-rotate-90" />
                          </button>
                          <button 
                            disabled={index === sortedCustomModules.length - 1}
                            onClick={() => moveModule(module.id, "down")}
                            className="p-1.5 hover:bg-white/10 rounded disabled:opacity-20 transition-colors"
                          >
                            <ChevronRight size={14} className="rotate-90" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* Module Management */}
          <section className="space-y-4">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <Zap size={20} className="text-mint-primary" />
              Module Management
            </h3>
            <div className="gtk-card divide-y divide-white/5">
              {alphabeticalModules.map((module) => (
                <div key={module.id} className="p-4 flex items-center justify-between hover:bg-white/5 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className={`p-2 rounded-lg ${module.enabled ? "bg-mint-primary/10 text-mint-primary" : "bg-white/5 text-gray-500"}`}>
                      <module.icon size={20} />
                    </div>
                    <div>
                      <p className="font-medium text-sm">{module.name}</p>
                      <p className="text-xs text-gray-500">{module.description}</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={module.enabled} 
                      onChange={() => toggleModule(module.id)}
                      className="sr-only peer" 
                    />
                    <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-mint-primary"></div>
                  </label>
                </div>
              ))}
            </div>
          </section>

          {/* General Settings */}
          <section className="space-y-4">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <Monitor size={20} className="text-mint-primary" />
              General Appearance
            </h3>
            <div className="gtk-card p-6 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Theme Mode</p>
                  <p className="text-xs text-gray-500">Choose your preferred interface style</p>
                </div>
                <div className="flex bg-black/20 p-1 rounded-lg border border-[var(--border-main)]">
                  <button 
                    onClick={() => setTheme("dark")}
                    className={`px-3 py-1.5 rounded-md text-xs font-bold flex items-center gap-2 transition-all ${
                      theme === "dark" ? "bg-mint-primary text-white" : "text-gray-500 hover:text-[var(--text-main)]"
                    }`}
                  >
                    <Moon size={14} />
                    Dark
                  </button>
                  <button 
                    onClick={() => setTheme("light")}
                    className={`px-3 py-1.5 rounded-md text-xs font-bold flex items-center gap-2 transition-all ${
                      theme === "light" ? "bg-mint-primary text-white" : "text-gray-500 hover:text-[var(--text-main)]"
                    }`}
                  >
                    <Sun size={14} />
                    Light
                  </button>
                  <button 
                    onClick={() => setTheme("system")}
                    className={`px-3 py-1.5 rounded-md text-xs font-bold flex items-center gap-2 transition-all ${
                      theme === "system" ? "bg-mint-primary text-white" : "text-gray-500 hover:text-[var(--text-main)]"
                    }`}
                  >
                    <Monitor size={14} />
                    System
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Color Palette</p>
                  <p className="text-xs text-gray-500">Follow system colors or use AddToys default</p>
                </div>
                <div className="flex bg-black/20 p-1 rounded-lg border border-[var(--border-main)]">
                  <button 
                    onClick={() => setColorPalette("mint")}
                    className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all ${
                      colorPalette === "mint" ? "bg-mint-primary text-white" : "text-gray-500 hover:text-[var(--text-main)]"
                    }`}
                  >
                    AddToys Mint
                  </button>
                  <button 
                    onClick={() => setColorPalette("system")}
                    className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all ${
                      colorPalette === "system" ? "bg-mint-primary text-white" : "text-gray-500 hover:text-[var(--text-main)]"
                    }`}
                  >
                    System Default
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Translucent UI</p>
                  <p className="text-xs text-gray-500">Enable slight transparency/blur effects</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={isTranslucent}
                    onChange={(e) => setIsTranslucent(e.target.checked)}
                    className="sr-only peer" 
                  />
                  <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-mint-primary"></div>
                </label>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Start with System</p>
                  <p className="text-xs text-gray-500 max-w-md">
                    Automatically start AddToys when you log in. Some functions, such as global shortcuts and background monitoring, may be compromised without system startup.
                  </p>
                </div>
                <label className="relative inline-flex inline-flex items-center cursor-pointer">
                  <input type="checkbox" defaultChecked className="sr-only peer" />
                  <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-mint-primary"></div>
                </label>
              </div>

              <div className="pt-4 border-t border-white/5">
                <div className="flex items-center gap-3 text-mint-primary mb-2">
                  <Monitor size={16} />
                  <p className="text-sm font-bold">System Tray Integration</p>
                </div>
                <p className="text-xs text-gray-500 leading-relaxed">
                  When running, AddToys stays active in the Notification Area/System Tray of the Linux Panel. Clicking the tray icon will instantly open the application's home page.
                </p>
              </div>
            </div>
          </section>

          {/* Localization Settings */}
          <section className="space-y-4">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <Languages size={20} className="text-mint-primary" />
              Language & Localization
            </h3>
            <div className="gtk-card p-6 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">System Language Integration</p>
                  <p className="text-xs text-gray-500">Synchronize with Linux language packs and locales</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" defaultChecked className="sr-only peer" />
                  <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-mint-primary"></div>
                </label>
              </div>
              <div className="space-y-2">
                <p className="text-sm font-medium">Preferred Language</p>
                <select className="w-full bg-[#252525] border border-white/10 rounded p-2 text-sm outline-none">
                  <option>Default (System Locale)</option>
                  <option>English (US)</option>
                  <option>Portuguese (Brazil)</option>
                  <option>Spanish (Spain)</option>
                  <option>French (France)</option>
                  <option>German (Germany)</option>
                </select>
                <p className="text-[10px] text-gray-500 italic">AddToys automatically detects and adapts to your Linux distribution's language settings.</p>
              </div>
            </div>
          </section>
        </div>

        <div className="space-y-8">
          {/* About Section */}
          <section className="space-y-4">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <Database size={20} className="text-mint-primary" />
              About AddToys
            </h3>
            <div className="gtk-card p-6 space-y-4">
              <div className="flex items-center gap-4 mb-4">
                <AddToysLogo className="w-12 h-12" />
                <div>
                  <p className="font-bold">AddToys v1.0.0</p>
                  <p className="text-xs text-gray-500">Stable Release</p>
                </div>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed">
                AddToys is an open-source suite of productivity tools for Linux and other distributions, inspired by Microsoft PowerToys. This application was developed by iosephkarl, a No-Code developer, leveraging Google AI Studio.
              </p>
              <div className="pt-4 space-y-2">
                <a 
                  href="https://github.com/iosephkarl" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-2 hover:bg-white/5 rounded text-xs text-gray-300 transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <Github size={14} />
                    iosephkarl
                  </div>
                  <ExternalLink size={12} />
                </a>
                <a href="#" className="flex items-center justify-between p-2 hover:bg-white/5 rounded text-xs text-gray-300 transition-colors">
                  <div className="flex items-center gap-2">
                    <Bell size={14} />
                    Release Notes
                  </div>
                  <ExternalLink size={12} />
                </a>
              </div>
            </div>
          </section>

          {/* Backup & Reset */}
          <section className="space-y-4">
            <h3 className="text-lg font-semibold text-red-400">Danger Zone</h3>
            <div className="gtk-card p-6 space-y-4 border-red-500/20">
              <button className="w-full gtk-button text-xs text-red-400 border-red-500/20 hover:bg-red-500/10">
                Reset All Settings
              </button>
              <button className="w-full gtk-button text-xs">
                Export Configuration
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
