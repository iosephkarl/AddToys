import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Search, Terminal, File, Globe, Command, ArrowRight } from "lucide-react";

const MOCK_RESULTS = [
  { id: 1, name: "Firefox", type: "app", icon: Globe, description: "Web Browser" },
  { id: 2, name: "Terminal", type: "app", icon: Terminal, description: "Command Line" },
  { id: 3, name: "index.html", type: "file", icon: File, description: "~/Projects/AddToys" },
  { id: 4, name: "Settings", type: "app", icon: Command, description: "System Configuration" },
  { id: 5, name: "Calculator", type: "app", icon: Command, description: "Math tool" },
];

export default function AddRun() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState(MOCK_RESULTS);
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    if (query.trim() === "") {
      setResults(MOCK_RESULTS);
    } else {
      const filtered = MOCK_RESULTS.filter(r => 
        r.name.toLowerCase().includes(query.toLowerCase())
      );
      setResults(filtered);
    }
    setSelectedIndex(0);
  }, [query]);

  return (
    <div className="max-w-2xl mx-auto pt-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">AddRun</h1>
        <p className="text-gray-400">Press <kbd className="px-2 py-1 bg-white/10 rounded text-xs">Alt + Space</kbd> to launch from anywhere.</p>
      </div>

      <div className="gtk-card p-2 shadow-2xl border-mint-primary/20">
        <div className="flex items-center gap-3 px-4 py-3 border-b border-white/5">
          <Search className="text-mint-primary" size={24} />
          <input 
            autoFocus
            type="text" 
            placeholder="Search apps, files, and commands..."
            className="flex-1 bg-transparent border-none outline-none text-xl"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <div className="max-h-[400px] overflow-y-auto p-2">
          {results.length > 0 ? (
            results.map((result, index) => (
              <div 
                key={result.id}
                onMouseEnter={() => setSelectedIndex(index)}
                className={`flex items-center justify-between p-3 rounded-lg cursor-pointer transition-colors ${
                  index === selectedIndex ? "bg-mint-primary/20 border border-mint-primary/30" : "hover:bg-white/5"
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`p-2 rounded-lg ${index === selectedIndex ? "bg-mint-primary text-white" : "bg-white/5 text-gray-400"}`}>
                    <result.icon size={20} />
                  </div>
                  <div>
                    <p className="font-medium">{result.name}</p>
                    <p className="text-xs text-gray-500">{result.description}</p>
                  </div>
                </div>
                {index === selectedIndex && (
                  <div className="flex items-center gap-2 text-xs text-mint-primary font-bold">
                    <span>ENTER TO LAUNCH</span>
                    <ArrowRight size={14} />
                  </div>
                )}
              </div>
            ))
          ) : (
            <div className="p-8 text-center text-gray-500">
              No results found for "{query}"
            </div>
          )}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-4">
        <div className="gtk-card p-4">
          <h4 className="font-bold mb-2 text-sm">Plugins</h4>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-gray-400">Applications</span>
              <span className="text-green-500 font-bold">ON</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-gray-400">Calculator</span>
              <span className="text-green-500 font-bold">ON</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-gray-400">Shell Commands</span>
              <span className="text-green-500 font-bold">ON</span>
            </div>
          </div>
        </div>
        <div className="gtk-card p-4">
          <h4 className="font-bold mb-2 text-sm">Shortcuts</h4>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-gray-400">Web Search</span>
              <span className="px-1.5 py-0.5 bg-white/5 rounded text-[10px]">??</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-gray-400">Calculator</span>
              <span className="px-1.5 py-0.5 bg-white/5 rounded text-[10px]">=</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
