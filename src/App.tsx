import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Settings as SettingsIcon, 
  Info as InfoIcon,
  Menu,
  X,
  ChevronRight,
  Monitor,
  Search,
  Pipette,
  Image as ImageIcon,
  Type,
  Keyboard,
  FileText,
  Zap,
  Layout,
  ExternalLink
} from "lucide-react";
import { MODULES, Module } from "./constants";

type SortMode = "alphabetical" | "custom";

// Components
import Dashboard from "./components/Dashboard";
import AddRun from "./components/AddRun";
import AddZones from "./components/AddZones";
import ColorPicker from "./components/ColorPicker";
import ImageResizer from "./components/ImageResizer";
import TextExtractor from "./components/TextExtractor";
import KeyboardManager from "./components/KeyboardManager";
import PowerRename from "./components/PowerRename";
import AlwaysOnTop from "./components/AlwaysOnTop";
import ScreenRuler from "./components/ScreenRuler";
import ZoomIt from "./components/ZoomIt";
import ShortcutGuide from "./components/ShortcutGuide";
import QuickAccent from "./components/QuickAccent";
import CropAndLock from "./components/CropAndLock";
import AdvancedPaste from "./components/AdvancedPaste";
import ClipboardOverlay from "./components/ClipboardOverlay";
import Settings from "./components/Settings";

import AddToysLogo from "./components/AddToysLogo";

export default function App() {
  const [activeModule, setActiveModule] = useState<string>("dashboard");
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [modules, setModules] = useState<Module[]>(MODULES);
  const [sortMode, setSortMode] = useState<SortMode>("alphabetical");
  const [customOrder, setCustomOrder] = useState<string[]>(MODULES.map(m => m.id));
  const [isClipboardOverlayOpen, setIsClipboardOverlayOpen] = useState(false);
  const [systemInfo, setSystemInfo] = useState<any>(null);
  
  // Appearance State
  const [theme, setTheme] = useState<"dark" | "light" | "system">("dark");
  const [colorPalette, setColorPalette] = useState<"mint" | "system">("mint");
  const [isTranslucent, setIsTranslucent] = useState(true);

  useEffect(() => {
    fetchSystemInfo();
    
    // Apply Theme
    const root = window.document.documentElement;
    const applyTheme = (t: "dark" | "light" | "system") => {
      if (t === "system") {
        const isDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
        root.classList.toggle("light", !isDark);
      } else {
        root.classList.toggle("light", t === "light");
      }
    };
    
    applyTheme(theme);

    // Listen for system theme changes if set to system
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = () => {
      if (theme === "system") applyTheme("system");
    };
    mediaQuery.addEventListener("change", handleChange);

    // Apply Color Palette
    if (colorPalette === "system") {
      // Mock system color (e.g., Linux Mint default green or user preference)
      root.style.setProperty("--mint-primary", "#87A556"); // Slightly different green
    } else {
      root.style.setProperty("--mint-primary", "#4CAF50"); // AddToys default
    }

    // Apply Translucency
    if (isTranslucent) {
      root.classList.add("translucent");
    } else {
      root.classList.remove("translucent");
    }
    
    const handleKeyDown = (e: KeyboardEvent) => {
      // Simulate Super+Shift+V (Meta/Cmd + Shift + V)
      if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key.toLowerCase() === 'v') {
        e.preventDefault();
        setIsClipboardOverlayOpen(prev => !prev);
      }
    };

    const handleOpenAdvancedPaste = () => {
      setActiveModule("advancedpaste");
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('open-advanced-paste', handleOpenAdvancedPaste);
    
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('open-advanced-paste', handleOpenAdvancedPaste);
      mediaQuery.removeEventListener("change", handleChange);
    };
  }, [theme, colorPalette, isTranslucent]);

  const fetchSystemInfo = async () => {
    try {
      const res = await fetch("/api/system/info");
      const data = await res.json();
      setSystemInfo(data);
    } catch (e) {
      console.error("Failed to fetch system info", e);
    }
  };

  const getSortedModules = () => {
    const dashboardModule = modules.find(m => m.id === "dashboard");
    const otherModules = modules.filter(m => m.id !== "dashboard");

    let sorted: Module[];
    if (sortMode === "alphabetical") {
      sorted = [...otherModules].sort((a, b) => a.name.localeCompare(b.name));
    } else {
      // Custom order
      sorted = [...otherModules].sort((a, b) => {
        const indexA = customOrder.indexOf(a.id);
        const indexB = customOrder.indexOf(b.id);
        if (indexA === -1) return 1;
        if (indexB === -1) return -1;
        return indexA - indexB;
      });
    }

    return dashboardModule ? [dashboardModule, ...sorted] : sorted;
  };

  const sortedModules = getSortedModules();

  const renderModule = () => {
    switch (activeModule) {
      case "dashboard":
        return <Dashboard systemInfo={systemInfo} modules={sortedModules} onNavigate={setActiveModule} />;
      case "addrun":
        return <AddRun />;
      case "addzones":
        return <AddZones />;
      case "colorpicker":
        return <ColorPicker />;
      case "imageresizer":
        return <ImageResizer />;
      case "textextractor":
        return <TextExtractor />;
      case "keyboardmanager":
        return <KeyboardManager />;
      case "powerrename":
        return <PowerRename />;
      case "alwaysontop":
        return <AlwaysOnTop />;
      case "screenruler":
        return <ScreenRuler />;
      case "zoomit":
        return <ZoomIt />;
      case "shortcutguide":
        return <ShortcutGuide />;
      case "quickaccent":
        return <QuickAccent />;
      case "croplandlock":
        return <CropAndLock />;
      case "advancedpaste":
        return <AdvancedPaste />;
      case "settings":
        return (
          <Settings 
            modules={modules} 
            setModules={setModules} 
            sortMode={sortMode} 
            setSortMode={setSortMode}
            customOrder={customOrder}
            setCustomOrder={setCustomOrder}
            theme={theme}
            setTheme={setTheme}
            colorPalette={colorPalette}
            setColorPalette={setColorPalette}
            isTranslucent={isTranslucent}
            setIsTranslucent={setIsTranslucent}
          />
        );
      default:
        return (
          <div className="flex flex-col items-center justify-center h-full text-gray-400">
            <InfoIcon size={48} className="mb-4 opacity-20" />
            <p className="text-xl">Module "{activeModule}" is under development</p>
          </div>
        );
    }
  };

  return (
    <div className="flex h-screen bg-[var(--bg-main)] overflow-hidden">
      {/* Sidebar */}
      <motion.aside 
        initial={false}
        animate={{ width: isSidebarOpen ? 280 : 80 }}
        className="bg-[var(--bg-sidebar)] border-r border-[var(--border-main)] flex flex-col z-20"
      >
        <div className="p-4 flex items-center justify-between border-b border-[var(--border-main)] h-16">
          {isSidebarOpen && (
            <div className="flex items-center gap-2">
              <AddToysLogo className="w-8 h-8" />
              <span className="font-bold text-xl tracking-tight">AddToys</span>
            </div>
          )}
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-2 hover:bg-white/5 rounded-lg transition-colors"
          >
            {isSidebarOpen ? <Menu size={20} /> : <ChevronRight size={20} />}
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-1">
          {sortedModules.map((module) => (
            <button
              key={module.id}
              onClick={() => setActiveModule(module.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all group ${
                activeModule === module.id 
                  ? "bg-mint-primary text-white shadow-lg shadow-mint-primary/20" 
                  : "hover:bg-black/5 dark:hover:bg-white/5 text-gray-500 hover:text-[var(--text-main)]"
              }`}
            >
              <module.icon size={20} className={activeModule === module.id ? "text-white" : "group-hover:text-mint-primary"} />
              {isSidebarOpen && (
                <div className="flex flex-col items-start text-left">
                  <span className="text-sm font-medium">{module.name}</span>
                </div>
              )}
            </button>
          ))}
        </nav>

        <div className="p-2 border-t border-[var(--border-main)] space-y-1">
          <button
            onClick={() => setActiveModule("settings")}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${
              activeModule === "settings" 
                ? "bg-mint-primary text-white" 
                : "hover:bg-black/5 dark:hover:bg-white/5 text-gray-500 hover:text-[var(--text-main)]"
            }`}
          >
            <SettingsIcon size={20} />
            {isSidebarOpen && <span className="text-sm font-medium">Settings</span>}
          </button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative overflow-hidden">
        {/* Header */}
        <header className="h-16 border-b border-[var(--border-main)] flex items-center justify-between px-8 bg-[var(--bg-main)]/80 backdrop-blur-md sticky top-0 z-10">
          <h2 className="text-lg font-semibold text-[var(--text-main)] capitalize">
            {modules.find(m => m.id === activeModule)?.name || activeModule}
          </h2>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1 bg-black/5 dark:bg-white/5 rounded-full text-xs text-gray-500">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              System Active
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeModule}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="max-w-5xl mx-auto h-full"
            >
              {renderModule()}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      <ClipboardOverlay 
        isOpen={isClipboardOverlayOpen} 
        onClose={() => setIsClipboardOverlayOpen(false)} 
      />
    </div>
  );
}
