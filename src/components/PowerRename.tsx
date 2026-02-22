import React, { useState } from "react";
import { FileText, Search, Replace, Settings2, Play, Trash2, File } from "lucide-react";

interface FileItem {
  id: string;
  original: string;
  preview: string;
  selected: boolean;
}

export default function PowerRename() {
  const [search, setSearch] = useState("");
  const [replace, setReplace] = useState("");
  const [files, setFiles] = useState<FileItem[]>([
    { id: "1", original: "IMG_20240101_001.jpg", preview: "IMG_20240101_001.jpg", selected: true },
    { id: "2", original: "IMG_20240101_002.jpg", preview: "IMG_20240101_002.jpg", selected: true },
    { id: "3", original: "IMG_20240101_003.jpg", preview: "IMG_20240101_003.jpg", selected: true },
    { id: "4", original: "document_final_v1.pdf", preview: "document_final_v1.pdf", selected: true },
  ]);

  const updatePreview = (s: string, r: string) => {
    setFiles(files.map(f => {
      if (!f.selected || s === "") return { ...f, preview: f.original };
      try {
        const newName = f.original.replace(new RegExp(s, "g"), r);
        return { ...f, preview: newName };
      } catch (e) {
        return { ...f, preview: f.original };
      }
    }));
  };

  const handleSearchChange = (val: string) => {
    setSearch(val);
    updatePreview(val, replace);
  };

  const handleReplaceChange = (val: string) => {
    setReplace(val);
    updatePreview(search, val);
  };

  return (
    <div className="space-y-8">
      <section>
        <h1 className="text-3xl font-bold mb-2">PowerRename</h1>
        <p className="text-gray-400">A bulk renaming tool with advanced search and replace capabilities.</p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="gtk-card p-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase flex items-center gap-2">
                  <Search size={14} />
                  Search for
                </label>
                <input 
                  type="text" 
                  className="gtk-input" 
                  placeholder="Enter text or regex..."
                  value={search}
                  onChange={(e) => handleSearchChange(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase flex items-center gap-2">
                  <Replace size={14} />
                  Replace with
                </label>
                <input 
                  type="text" 
                  className="gtk-input" 
                  placeholder="Enter replacement text..."
                  value={replace}
                  onChange={(e) => handleReplaceChange(e.target.value)}
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-4 pt-2">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input type="checkbox" className="w-4 h-4 rounded accent-mint-primary" />
                <span className="text-xs text-gray-400 group-hover:text-gray-200">Use Regular Expressions</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer group">
                <input type="checkbox" className="w-4 h-4 rounded accent-mint-primary" />
                <span className="text-xs text-gray-400 group-hover:text-gray-200">Case Sensitive</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer group">
                <input type="checkbox" className="w-4 h-4 rounded accent-mint-primary" />
                <span className="text-xs text-gray-400 group-hover:text-gray-200">Match All Occurrences</span>
              </label>
            </div>
          </div>

          <div className="gtk-card overflow-hidden">
            <div className="p-4 bg-white/5 border-b border-white/5 flex items-center justify-between">
              <h3 className="text-sm font-bold text-gray-400 uppercase">Rename Preview</h3>
              <div className="flex items-center gap-4">
                <span className="text-xs text-gray-500">{files.filter(f => f.selected).length} files selected</span>
                <button className="text-xs text-mint-primary font-bold hover:underline">Select All</button>
              </div>
            </div>
            <div className="max-h-[400px] overflow-y-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#1a1a1a] sticky top-0">
                  <tr>
                    <th className="p-4 w-10"></th>
                    <th className="p-4 font-semibold text-gray-500">Original Name</th>
                    <th className="p-4 font-semibold text-gray-500">New Name</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {files.map((file) => (
                    <tr key={file.id} className="hover:bg-white/5 transition-colors">
                      <td className="p-4">
                        <input 
                          type="checkbox" 
                          checked={file.selected} 
                          onChange={() => {}} 
                          className="w-4 h-4 rounded accent-mint-primary" 
                        />
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <File size={16} className="text-gray-600" />
                          <span className="truncate max-w-[200px]">{file.original}</span>
                        </div>
                      </td>
                      <td className="p-4">
                        <span className={file.original !== file.preview ? "text-mint-primary font-medium" : "text-gray-500 italic"}>
                          {file.preview}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="gtk-card p-6 space-y-6">
            <h3 className="font-bold border-b border-white/5 pb-2 flex items-center gap-2">
              <Settings2 size={18} className="text-mint-primary" />
              Options
            </h3>
            <div className="space-y-4">
              <div className="space-y-2">
                <p className="text-xs font-bold text-gray-500 uppercase">Apply to</p>
                <select className="w-full bg-[#252525] border border-white/10 rounded p-2 text-sm outline-none">
                  <option>Filename and Extension</option>
                  <option>Filename only</option>
                  <option>Extension only</option>
                </select>
              </div>
              <div className="space-y-2">
                <p className="text-xs font-bold text-gray-500 uppercase">Text Formatting</p>
                <select className="w-full bg-[#252525] border border-white/10 rounded p-2 text-sm outline-none">
                  <option>None</option>
                  <option>lowercase</option>
                  <option>UPPERCASE</option>
                  <option>Title Case</option>
                </select>
              </div>
              <div className="pt-4 space-y-3">
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input type="checkbox" className="w-4 h-4 rounded accent-mint-primary" />
                  <span className="text-sm text-gray-300">Exclude Folders</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input type="checkbox" className="w-4 h-4 rounded accent-mint-primary" />
                  <span className="text-sm text-gray-300">Exclude Files</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input type="checkbox" className="w-4 h-4 rounded accent-mint-primary" />
                  <span className="text-sm text-gray-300">Enumerate Items</span>
                </label>
              </div>
            </div>
            <button className="w-full gtk-button-primary flex items-center justify-center gap-2 py-3">
              <Play size={20} />
              Apply Rename
            </button>
          </div>

          <div className="gtk-card p-4 bg-blue-500/5 border-blue-500/20">
            <p className="text-xs text-blue-200/80 leading-relaxed">
              <strong>Tip:</strong> You can drag and drop files directly into the preview area to add them to the rename list.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
