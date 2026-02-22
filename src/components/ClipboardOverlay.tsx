import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Clipboard, 
  Search, 
  Trash2, 
  Clock, 
  X, 
  Copy,
  Check,
  MoreHorizontal,
  Smile,
  FileImage,
  Languages,
  Pin,
  Heart,
  Type
} from "lucide-react";

interface ClipboardItem {
  id: string;
  content: string;
  timestamp: number;
  type: "text" | "image";
  isPinned?: boolean;
}

interface ClipboardOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

type TabType = "clipboard" | "emoji" | "gif" | "kaomoji" | "symbols";

export default function ClipboardOverlay({ isOpen, onClose }: ClipboardOverlayProps) {
  const [history, setHistory] = useState<ClipboardItem[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<TabType>("clipboard");

  // Mock initial history
  useEffect(() => {
    const mockHistory: ClipboardItem[] = [
      { id: "1", content: "https://github.com/iosephkarl", timestamp: Date.now() - 1000 * 60 * 5, type: "text", isPinned: true },
      { id: "2", content: "AddToys is an open-source suite of productivity tools...", timestamp: Date.now() - 1000 * 60 * 15, type: "text" },
      { id: "3", content: "sudo apt update && sudo apt upgrade", timestamp: Date.now() - 1000 * 60 * 60, type: "text" },
      { id: "4", content: "Color Hex: #00FF00", timestamp: Date.now() - 1000 * 60 * 120, type: "text" },
      { id: "5", content: "Meeting notes from Feb 21st", timestamp: Date.now() - 1000 * 60 * 240, type: "text" },
    ];
    setHistory(mockHistory);
  }, []);

  const filteredHistory = history
    .filter(item => item.content.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => {
      if (a.isPinned && !b.isPinned) return -1;
      if (!a.isPinned && b.isPinned) return 1;
      return b.timestamp - a.timestamp;
    });

  const handleCopy = (item: ClipboardItem) => {
    navigator.clipboard.writeText(item.content);
    setCopiedId(item.id);
    setTimeout(() => {
      setCopiedId(null);
      onClose();
    }, 800);
  };

  const togglePin = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setHistory(prev => prev.map(item => 
      item.id === id ? { ...item, isPinned: !item.isPinned } : item
    ));
  };

  const removeItem = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setHistory(prev => prev.filter(item => item.id !== id));
  };

  const clearAll = () => {
    setHistory(prev => prev.filter(item => item.isPinned));
  };

  const tabs = [
    { id: "clipboard", icon: Clipboard, label: "Clipboard" },
    { id: "emoji", icon: Smile, label: "Emoji" },
    { id: "gif", icon: FileImage, label: "GIF" },
    { id: "kaomoji", icon: Type, label: "Kaomoji" },
    { id: "symbols", icon: Languages, label: "Symbols" },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <div className="fixed inset-0 z-[100]" onClick={onClose} />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed bottom-6 right-6 w-[360px] h-[520px] bg-[var(--bg-main)]/85 backdrop-blur-xl border border-[var(--border-main)] rounded-2xl shadow-2xl z-[101] flex flex-col overflow-hidden"
          >
            {/* Top Handle & Close */}
            <div className="h-8 flex items-center justify-center relative">
              <div className="w-10 h-1 bg-black/20 dark:bg-white/20 rounded-full" />
              <button 
                onClick={onClose}
                className="absolute right-2 top-2 p-1 hover:bg-black/5 dark:hover:bg-white/10 rounded-full text-gray-400 hover:text-[var(--text-main)] transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            {/* Tab Navigation - Clipboard First */}
            <div className="px-4 pb-2 flex items-center justify-center gap-6 border-b border-[var(--border-main)]">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as TabType)}
                  className={`p-2 relative transition-colors ${
                    activeTab === tab.id ? "text-mint-primary" : "text-gray-500 hover:text-[var(--text-main)]"
                  }`}
                >
                  <tab.icon size={20} />
                  {activeTab === tab.id && (
                    <motion.div 
                      layoutId="activeTab"
                      className="absolute -bottom-2 left-0 right-0 h-0.5 bg-mint-primary rounded-full"
                    />
                  )}
                </button>
              ))}
            </div>

            {activeTab === "clipboard" ? (
              <>
                {/* Clipboard Header */}
                <div className="p-4 flex items-center justify-between">
                  <h3 className="text-sm font-medium text-[var(--text-main)]">Área de Transferência</h3>
                  <button 
                    onClick={clearAll}
                    className="text-xs px-3 py-1.5 bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 rounded-md text-gray-500 dark:text-gray-300 transition-colors"
                  >
                    Limpar tudo
                  </button>
                </div>

                {/* Search */}
                <div className="px-4 mb-2">
                  <div className="relative">
                    <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                    <input 
                      type="text"
                      placeholder="Search history..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full bg-black/5 dark:bg-white/5 border border-[var(--border-main)] rounded-lg py-2 pl-9 pr-3 text-xs outline-none focus:border-mint-primary/50 transition-colors text-[var(--text-main)]"
                    />
                  </div>
                </div>

                {/* History List */}
                <div className="flex-1 overflow-y-auto p-2 space-y-1 custom-scrollbar">
                  {filteredHistory.length > 0 ? (
                    filteredHistory.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => handleCopy(item)}
                        className={`w-full text-left p-4 rounded-xl transition-all group relative border ${
                          item.isPinned ? "bg-mint-primary/5 border-mint-primary/20" : "bg-black/5 dark:bg-white/5 border-transparent hover:border-[var(--border-main)]"
                        }`}
                      >
                        <div className="flex justify-between items-start mb-2">
                          <div className="flex items-center gap-2 text-[10px] text-gray-500">
                            <Clock size={10} />
                            {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </div>
                          <div className="flex items-center gap-2">
                            <button 
                              onClick={(e) => togglePin(item.id, e)}
                              className={`p-1 rounded transition-colors ${
                                item.isPinned ? "text-mint-primary bg-mint-primary/10" : "text-gray-500 hover:text-[var(--text-main)] opacity-0 group-hover:opacity-100"
                              }`}
                            >
                              <Pin size={14} className={item.isPinned ? "fill-current" : ""} />
                            </button>
                            <button 
                              onClick={(e) => removeItem(item.id, e)}
                              className="p-1 hover:bg-red-500/10 rounded text-gray-500 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </div>
                        <p className="text-sm text-gray-500 dark:text-gray-300 line-clamp-3 break-all leading-relaxed">
                          {item.content}
                        </p>
                        
                        {copiedId === item.id && (
                          <div className="absolute inset-0 bg-mint-primary/20 rounded-xl flex items-center justify-center backdrop-blur-[2px]">
                            <div className="bg-mint-primary text-white text-xs font-bold py-1.5 px-3 rounded-full flex items-center gap-2 shadow-xl">
                              <Check size={14} />
                              Copiado
                            </div>
                          </div>
                        )}
                      </button>
                    ))
                  ) : (
                    <div className="h-full flex flex-col items-center justify-center text-gray-600 gap-3 opacity-50">
                      <Clipboard size={48} strokeWidth={1.5} />
                      <p className="text-sm">Área de transferência vazia</p>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-gray-500 p-8 text-center">
                <div className="p-4 bg-black/5 dark:bg-white/5 rounded-full mb-4">
                  {React.createElement(tabs.find(t => t.id === activeTab)?.icon || Clipboard, { size: 32 })}
                </div>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-300 mb-1">{tabs.find(t => t.id === activeTab)?.label} coming soon</p>
                <p className="text-xs text-gray-500">This feature will be integrated with your Linux system emojis and assets.</p>
              </div>
            )}

            {/* Footer */}
            <div className="p-3 border-t border-[var(--border-main)] bg-black/5 dark:bg-white/5 flex justify-between items-center">
              <span className="text-[10px] text-gray-500 font-medium">
                {history.length} / 30 itens
              </span>
              <button 
                className="text-[10px] text-mint-primary hover:text-mint-primary/80 font-bold uppercase tracking-wider transition-colors"
                onClick={() => {
                  onClose();
                  window.dispatchEvent(new CustomEvent('open-advanced-paste'));
                }}
              >
                Configurações
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
