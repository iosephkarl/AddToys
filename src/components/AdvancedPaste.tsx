import React, { useState } from "react";
import { motion } from "motion/react";
import { 
  Clipboard, 
  FileText, 
  Code, 
  Image as ImageIcon, 
  Music, 
  Video, 
  Download, 
  Copy, 
  Check,
  Zap,
  Settings2,
  Terminal
} from "lucide-react";

const FORMATS = [
  { id: "text", name: "Plain Text", icon: FileText, ext: ".txt" },
  { id: "markdown", name: "Markdown", icon: Terminal, ext: ".md" },
  { id: "json", name: "JSON", icon: Code, ext: ".json" },
  { id: "html", name: "HTML", icon: Code, ext: ".html" },
  { id: "png", name: "PNG Image", icon: ImageIcon, ext: ".png" },
];

const MEDIA_FORMATS = [
  { id: "mp3", name: "MP3 Audio", icon: Music, ext: ".mp3" },
  { id: "mp4", name: "MP4 Video", icon: Video, ext: ".mp4" },
];

export default function AdvancedPaste() {
  const [clipboardContent, setClipboardContent] = useState<string>("Sample clipboard content...");
  const [selectedFormat, setSelectedFormat] = useState("text");
  const [isProcessing, setIsProcessing] = useState(false);
  const [copied, setCopied] = useState(false);

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) setClipboardContent(text);
    } catch (err) {
      console.error("Failed to read clipboard", err);
    }
  };

  const handleTransform = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      alert(`Content transformed to ${selectedFormat} locally.`);
    }, 1500);
  };

  const copyResult = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8">
      <section>
        <h1 className="text-3xl font-bold mb-2">Advanced Paste</h1>
        <p className="text-gray-400">Transform clipboard content into any format locally. No AI, no cloud.</p>
        <div className="mt-4 p-3 bg-mint-primary/5 border border-mint-primary/20 rounded-lg flex items-center gap-3">
          <Zap size={16} className="text-mint-primary" />
          <p className="text-xs text-gray-300">
            Press <kbd className="px-1.5 py-0.5 bg-white/10 rounded font-mono text-mint-primary">Super + Shift + V</kbd> anywhere to open the minimalist Clipboard History overlay.
          </p>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {/* Clipboard Preview */}
          <div className="gtk-card p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-white/5 pb-4">
              <h3 className="font-bold flex items-center gap-2">
                <Clipboard size={18} className="text-mint-primary" />
                Current Clipboard
              </h3>
              <button 
                onClick={handlePaste}
                className="gtk-button text-xs flex items-center gap-2"
              >
                <Download size={14} />
                Fetch from Clipboard
              </button>
            </div>
            <div className="bg-[#111] rounded-lg p-4 font-mono text-sm min-h-[150px] max-h-[300px] overflow-y-auto text-gray-300">
              {clipboardContent}
            </div>
          </div>

          {/* Transformation Options */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="gtk-card p-6 space-y-4">
              <h4 className="font-bold text-sm uppercase text-gray-500 tracking-wider">Text & Code</h4>
              <div className="space-y-2">
                {FORMATS.map((format) => (
                  <button
                    key={format.id}
                    onClick={() => setSelectedFormat(format.id)}
                    className={`w-full flex items-center justify-between p-3 rounded-lg border transition-all ${
                      selectedFormat === format.id ? "border-mint-primary bg-mint-primary/5" : "border-white/5 hover:bg-white/5"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <format.icon size={16} className={selectedFormat === format.id ? "text-mint-primary" : "text-gray-400"} />
                      <span className="text-sm font-medium">{format.name}</span>
                    </div>
                    <span className="text-[10px] font-mono text-gray-600">{format.ext}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="gtk-card p-6 space-y-4">
              <h4 className="font-bold text-sm uppercase text-gray-500 tracking-wider">Media Transcoding</h4>
              <div className="space-y-2">
                {MEDIA_FORMATS.map((format) => (
                  <button
                    key={format.id}
                    onClick={() => setSelectedFormat(format.id)}
                    className={`w-full flex items-center justify-between p-3 rounded-lg border transition-all ${
                      selectedFormat === format.id ? "border-mint-primary bg-mint-primary/5" : "border-white/5 hover:bg-white/5"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <format.icon size={16} className={selectedFormat === format.id ? "text-mint-primary" : "text-gray-400"} />
                      <span className="text-sm font-medium">{format.name}</span>
                    </div>
                    <span className="text-[10px] font-mono text-gray-600">{format.ext}</span>
                  </button>
                ))}
              </div>
              <div className="pt-4 border-t border-white/5">
                <button className="w-full gtk-button text-xs flex items-center justify-center gap-2 py-2">
                  <ImageIcon size={14} />
                  Extract Text from Image (OCR)
                </button>
                <p className="text-[10px] text-gray-500 mt-2 italic text-center">Uses local Tesseract engine. No data leaves your machine.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="gtk-card p-6 space-y-6">
            <h3 className="font-bold border-b border-white/5 pb-2 flex items-center gap-2">
              <Settings2 size={18} className="text-mint-primary" />
              Action
            </h3>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <p className="text-xs font-bold text-gray-500 uppercase">Activation Shortcut</p>
                <kbd className="w-full flex justify-center py-3 bg-[#1a1a1a] rounded border border-white/10 text-sm font-mono text-mint-primary">
                  Super + Shift + V
                </kbd>
              </div>

              <button 
                onClick={handleTransform}
                disabled={isProcessing}
                className="w-full gtk-button-primary flex items-center justify-center gap-2 py-3 disabled:opacity-50"
              >
                {isProcessing ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                  >
                    <Zap size={20} />
                  </motion.div>
                ) : (
                  <Zap size={20} />
                )}
                {isProcessing ? "Processing Locally..." : "Paste & Transform"}
              </button>

              <button 
                onClick={copyResult}
                className="w-full gtk-button flex items-center justify-center gap-2 py-3"
              >
                {copied ? <Check size={20} className="text-green-500" /> : <Copy size={20} />}
                {copied ? "Copied to Clipboard!" : "Copy Result"}
              </button>
            </div>
          </div>

          <div className="gtk-card p-4 bg-blue-500/5 border-blue-500/20">
            <div className="flex gap-3">
              <Info size={20} className="text-blue-400 shrink-0" />
              <div className="space-y-1">
                <p className="text-xs font-bold text-blue-200">Local Processing Only</p>
                <p className="text-[10px] text-blue-200/70 leading-relaxed">
                  Advanced Paste does not use AI or cloud services. All transformations, OCR, and transcoding are performed using local system libraries.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Info({ size, className }: { size: number; className?: string }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M12 16v-4" />
      <path d="M12 8h.01" />
    </svg>
  );
}
