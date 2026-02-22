import React, { useState } from "react";
import { motion } from "motion/react";
import { Image as ImageIcon, Upload, Settings2, Download, X, Plus } from "lucide-react";

const PRESETS = [
  { id: "small", name: "Small", width: 854, height: 480 },
  { id: "medium", name: "Medium", width: 1366, height: 768 },
  { id: "large", name: "Large", width: 1920, height: 1080 },
  { id: "phone", name: "Phone", width: 1080, height: 1920 },
];

export default function ImageResizer() {
  const [selectedPreset, setSelectedPreset] = useState("medium");
  const [files, setFiles] = useState<File[]>([]);
  const [outputFormat, setOutputFormat] = useState("Original Format");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(Array.from(e.target.files));
    }
  };

  const processImages = async () => {
    if (files.length === 0) return;
    
    // Simulate processing
    alert(`Processing ${files.length} images to ${outputFormat}...`);
    
    if (outputFormat === "SVG (Vectorize/Wrap)") {
      for (const file of files) {
        const reader = new FileReader();
        reader.onload = (e) => {
          const base64 = e.target?.result as string;
          const svgContent = `
            <svg xmlns="http://www.w3.org/2000/svg" width="800" height="600">
              <image href="${base64}" width="100%" height="100%" />
            </svg>
          `.trim();
          
          const blob = new Blob([svgContent], { type: "image/svg+xml" });
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = file.name.replace(/\.[^/.]+$/, "") + ".svg";
          a.click();
          URL.revokeObjectURL(url);
        };
        reader.readAsDataURL(file);
      }
    }
  };

  return (
    <div className="space-y-8">
      <section>
        <h1 className="text-3xl font-bold mb-2">Image Resizer</h1>
        <p className="text-gray-400">Quickly resize one or many images from the file explorer.</p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {/* Dropzone */}
          <div className="gtk-card p-12 border-2 border-dashed border-white/10 hover:border-mint-primary/50 transition-colors flex flex-col items-center justify-center gap-4 group relative cursor-pointer">
            <input 
              type="file" 
              multiple 
              className="absolute inset-0 opacity-0 cursor-pointer" 
              onChange={handleFileChange}
            />
            <div className="p-4 bg-mint-primary/10 rounded-full text-mint-primary group-hover:scale-110 transition-transform">
              <Upload size={32} />
            </div>
            <div className="text-center">
              <p className="text-lg font-medium">Click or drag images here</p>
              <p className="text-sm text-gray-500">Supports PNG, JPG, WEBP, SVG</p>
            </div>
          </div>

          {/* File List */}
          {files.length > 0 && (
            <div className="gtk-card p-4 space-y-2">
              <div className="flex items-center justify-between mb-2 px-2">
                <span className="text-sm font-bold text-gray-400">{files.length} Files Selected</span>
                <button onClick={() => setFiles([])} className="text-xs text-red-400 hover:text-red-300">Clear All</button>
              </div>
              <div className="max-h-[300px] overflow-y-auto space-y-2">
                {files.map((file, i) => (
                  <div key={i} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                    <div className="flex items-center gap-3">
                      <ImageIcon size={20} className="text-gray-500" />
                      <div>
                        <p className="text-sm font-medium truncate max-w-[200px]">{file.name}</p>
                        <p className="text-[10px] text-gray-500">{(file.size / 1024).toFixed(1)} KB</p>
                      </div>
                    </div>
                    <button className="p-1 hover:bg-white/10 rounded text-gray-500"><X size={14} /></button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div className="gtk-card p-6 space-y-6">
            <h3 className="font-bold border-b border-white/5 pb-2 flex items-center gap-2">
              <Settings2 size={18} className="text-mint-primary" />
              Resize & Convert Settings
            </h3>

            <div className="space-y-4">
              <p className="text-xs font-bold text-gray-500 uppercase">Presets</p>
              <div className="space-y-2">
                {PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    onClick={() => setSelectedPreset(preset.id)}
                    className={`w-full flex items-center justify-between p-3 rounded-lg border transition-all ${
                      selectedPreset === preset.id ? "border-mint-primary bg-mint-primary/5" : "border-white/5 hover:bg-white/5"
                    }`}
                  >
                    <span className="text-sm font-medium">{preset.name}</span>
                    <span className="text-xs text-gray-500">{preset.width} × {preset.height}</span>
                  </button>
                ))}
                <button className="w-full flex items-center justify-center gap-2 p-3 rounded-lg border border-dashed border-white/10 hover:bg-white/5 text-xs text-gray-500">
                  <Plus size={14} />
                  Add Custom Preset
                </button>
              </div>

              <div className="pt-4 space-y-4">
                <div className="space-y-2">
                  <p className="text-xs font-bold text-gray-500 uppercase">Output Format</p>
                  <select 
                    className="w-full bg-[#252525] border border-white/10 rounded p-2 text-sm outline-none"
                    value={outputFormat}
                    onChange={(e) => setOutputFormat(e.target.value)}
                  >
                    <option>Original Format</option>
                    <option>PNG</option>
                    <option>JPG</option>
                    <option>WEBP</option>
                    <option>SVG (Vectorize/Wrap)</option>
                  </select>
                </div>

                <div className="space-y-3">
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input type="checkbox" defaultChecked className="w-4 h-4 rounded accent-mint-primary" />
                    <span className="text-sm text-gray-300">Ignore orientation</span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input type="checkbox" className="w-4 h-4 rounded accent-mint-primary" />
                    <span className="text-sm text-gray-300">Shrink only, don't enlarge</span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input type="checkbox" defaultChecked className="w-4 h-4 rounded accent-mint-primary" />
                    <span className="text-sm text-gray-300">Remove metadata</span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input type="checkbox" className="w-4 h-4 rounded accent-mint-primary" />
                    <span className="text-sm text-gray-300 font-bold text-mint-primary">Trace to Vector (Experimental)</span>
                  </label>
                </div>
              </div>

              <button 
                disabled={files.length === 0}
                onClick={processImages}
                className="w-full gtk-button-primary flex items-center justify-center gap-2 py-3 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Download size={20} />
                Process & Download
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
