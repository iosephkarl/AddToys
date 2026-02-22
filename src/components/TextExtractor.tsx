import React, { useState, useRef } from "react";
import { motion } from "motion/react";
import { Type, Camera, Copy, Check, Loader2, Image as ImageIcon, Sparkles } from "lucide-react";
import { GoogleGenAI } from "@google/genai";

export default function TextExtractor() {
  const [isExtracting, setIsExtracting] = useState(false);
  const [extractedText, setExtractedText] = useState("");
  const [copied, setCopied] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      const base64 = event.target?.result as string;
      setImagePreview(base64);
      await extractText(base64.split(",")[1]);
    };
    reader.readAsDataURL(file);
  };

  const extractText = async (base64Data: string) => {
    setIsExtracting(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: [
          {
            parts: [
              { inlineData: { data: base64Data, mimeType: "image/png" } },
              { text: "Extract all text from this image. Return only the text found, maintaining the layout if possible. If no text is found, say 'No text found'." }
            ]
          }
        ]
      });
      setExtractedText(response.text || "No text found.");
    } catch (error) {
      console.error("Extraction failed", error);
      setExtractedText("Error extracting text. Please check your API key.");
    } finally {
      setIsExtracting(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(extractedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <section className="text-center">
        <h1 className="text-3xl font-bold mb-2">Text Extractor</h1>
        <p className="text-gray-400">Powered by Gemini AI. Extract text from images or screenshots instantly.</p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="gtk-card p-6 flex flex-col items-center justify-center min-h-[300px] gap-6 relative group overflow-hidden">
            {imagePreview ? (
              <img src={imagePreview} alt="Preview" className="max-h-full rounded-lg shadow-lg" />
            ) : (
              <div className="text-center space-y-4">
                <div className="p-6 bg-mint-primary/10 rounded-full text-mint-primary mx-auto w-fit">
                  <ImageIcon size={48} />
                </div>
                <div>
                  <p className="text-lg font-medium">Upload an image</p>
                  <p className="text-sm text-gray-500">or take a screenshot (Super + Shift + T)</p>
                </div>
              </div>
            )}
            
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
              <button 
                onClick={() => fileInputRef.current?.click()}
                className="gtk-button-primary flex items-center gap-2"
              >
                <Camera size={20} />
                Select Image
              </button>
            </div>
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              accept="image/*" 
              onChange={handleFileChange} 
            />
          </div>

          <div className="gtk-card p-6">
            <h3 className="font-bold mb-4 flex items-center gap-2">
              <Sparkles size={18} className="text-mint-primary" />
              AI Capabilities
            </h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-mint-primary rounded-full"></div>
                Handwriting recognition
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-mint-primary rounded-full"></div>
                Multi-language support
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-mint-primary rounded-full"></div>
                Table data extraction
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-mint-primary rounded-full"></div>
                Code snippet detection
              </li>
            </ul>
          </div>
        </div>

        <div className="space-y-6">
          <div className="gtk-card p-6 flex flex-col h-full min-h-[400px]">
            <div className="flex items-center justify-between mb-4 border-b border-white/5 pb-2">
              <h3 className="font-bold flex items-center gap-2">
                <Type size={18} className="text-mint-primary" />
                Extracted Text
              </h3>
              {extractedText && (
                <button 
                  onClick={copyToClipboard}
                  className="flex items-center gap-2 text-xs text-gray-400 hover:text-mint-primary transition-colors"
                >
                  {copied ? <Check size={14} className="text-green-500" /> : <Copy size={14} />}
                  {copied ? "Copied!" : "Copy All"}
                </button>
              )}
            </div>

            <div className="flex-1 bg-[#1a1a1a] rounded-lg p-4 font-mono text-sm overflow-y-auto relative">
              {isExtracting ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#1a1a1a]/80">
                  <Loader2 size={32} className="text-mint-primary animate-spin" />
                  <p className="text-mint-primary font-medium animate-pulse">Analyzing image...</p>
                </div>
              ) : extractedText ? (
                <pre className="whitespace-pre-wrap leading-relaxed">{extractedText}</pre>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-gray-600 italic">
                  <p>Text will appear here after analysis</p>
                </div>
              )}
            </div>
            
            <div className="mt-4 flex gap-2">
              <button className="flex-1 gtk-button text-xs">Translate Text</button>
              <button className="flex-1 gtk-button text-xs">Format as Code</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
