import http.server
import socketserver
import json
import os
import platform
try:
    import psutil
except ImportError:
    psutil = None
from datetime import datetime

PORT = 3000

# --- Mock Data & Logic ---
class AddToysApp:
    def __init__(self):
        self.settings = {
            "dark_mode": True,
            "translucent": False,
            "start_on_boot": True
        }
        self.modules = {
            "addrun": True,
            "addzones": True,
            "color_picker": True,
            "image_resizer": True,
            "text_extractor": True,
            "keyboard_manager": True,
            "clipboard_history": True,
            "power_rename": True,
            "always_on_top": True,
            "screen_ruler": True,
            "zoom_it": True,
            "shortcut_guide": True,
            "quick_accent": True,
            "crop_and_lock": True
        }

    def get_system_info(self):
        if psutil:
            boot_time = datetime.fromtimestamp(psutil.boot_time())
            uptime = datetime.now() - boot_time
            return {
                "os": f"{platform.system()} {platform.release()}",
                "kernel": platform.version(),
                "cpu_usage": f"{psutil.cpu_percent()}%",
                "memory_usage": f"{psutil.virtual_memory().percent}%",
                "uptime": str(uptime).split('.')[0]
            }
        else:
            return {
                "os": f"{platform.system()} {platform.release()}",
                "kernel": platform.version(),
                "cpu_usage": "N/A (psutil not installed)",
                "memory_usage": "N/A (psutil not installed)",
                "uptime": "N/A"
            }

app_logic = AddToysApp()

class AddToysHandler(http.server.SimpleHTTPRequestHandler):
    def do_GET(self):
        if self.path == '/':
            self.send_response(200)
            self.send_header('Content-type', 'text/html')
            self.end_headers()
            self.wfile.write(self.get_index_html().encode())
        elif self.path == '/api/system':
            self.send_response(200)
            self.send_header('Content-type', 'application/json')
            self.end_headers()
            self.wfile.write(json.dumps(app_logic.get_system_info()).encode())
        else:
            super().do_GET()

    def do_POST(self):
        if self.path == '/api/ocr':
            self.send_response(200)
            self.send_header('Content-type', 'application/json')
            self.end_headers()
            # Mock OCR response
            self.wfile.write(json.dumps({"text": "Extracted text using local Tesseract OCR engine (Simulated)."}).encode())

    def get_index_html(self):
        return """
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>AddToys - Linux Productivity Suite</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://fonts.googleapis.com/icon?family=Material+Icons" rel="stylesheet">
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
        body { background-color: #0f172a; color: white; font-family: 'Inter', sans-serif; }
        .gtk-card { background-color: #1e293b; border-radius: 0.75rem; padding: 1.5rem; border: 1px solid rgba(255,255,255,0.05); }
        .sidebar-item { display: flex; align-items: center; padding: 0.6rem 1rem; border-radius: 0.5rem; cursor: pointer; transition: all 0.2s; margin-bottom: 2px; }
        .sidebar-item:hover { background-color: rgba(255,255,255,0.05); }
        .sidebar-item.active { background-color: #10b981; color: white; font-weight: 600; }
        .sidebar-item i { margin-right: 0.75rem; font-size: 20px; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #334155; border-radius: 3px; }
        ::-webkit-scrollbar-thumb:hover { background: #475569; }
    </style>
</head>
<body>
    <div class="flex h-screen overflow-hidden">
        <!-- Sidebar -->
        <div class="w-72 bg-slate-900 flex-shrink-0 border-r border-slate-800 flex flex-col">
            <div class="p-6 flex items-center gap-4 border-b border-slate-800">
                <svg width="40" height="40" viewBox="0 0 1024 1024" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect width="1024" height="1024" rx="160" fill="#555555"/>
                    <rect x="150" y="150" width="100" height="450" fill="#E81123"/>
                    <rect x="250" y="150" width="100" height="450" fill="#FF8C00"/>
                    <rect x="350" y="150" width="100" height="450" fill="#FFF100"/>
                    <rect x="450" y="150" width="100" height="450" fill="#00CC6A"/>
                    <rect x="550" y="150" width="100" height="450" fill="#0078D7"/>
                    <rect x="650" y="150" width="100" height="450" fill="#4B0082"/>
                    <rect x="750" y="150" width="100" height="450" fill="#8B00FF"/>
                    <text x="512" y="820" fill="white" font-family="Inter, sans-serif" font-weight="bold" font-size="180" text-anchor="middle">AddToys</text>
                </svg>
                <div class="flex flex-col">
                    <h1 class="text-xl font-bold leading-none">AddToys</h1>
                    <span class="text-[10px] text-emerald-400 font-bold tracking-widest uppercase mt-1">v1.0.0 Stable</span>
                </div>
            </div>
            <div class="flex-1 overflow-y-auto p-4" id="sidebar">
                <!-- Nav items will be injected here -->
            </div>
        </div>

        <!-- Main Content -->
        <div class="flex-1 overflow-y-auto bg-slate-950" id="content-scroll">
            <div class="max-w-5xl mx-auto p-10" id="content">
                <!-- Content will be injected here -->
            </div>
        </div>
    </div>

    <script>
        const tools = [
            { id: 'addrun', name: 'AddRun', icon: 'search', desc: 'Quick launcher for apps and files.' },
            { id: 'addzones', name: 'AddZones', icon: 'grid_view', desc: 'Window layout manager.' },
            { id: 'always_on_top', name: 'Always On Top', icon: 'push_pin', desc: 'Pin windows to stay above others.' },
            { id: 'clipboard_history', name: 'Clipboard History', icon: 'content_paste', desc: 'Track and manage clipboard items.' },
            { id: 'color_picker', name: 'Color Picker', icon: 'colorize', desc: 'System-wide color selection tool.' },
            { id: 'crop_and_lock', name: 'Crop and Lock', icon: 'crop', desc: 'Create cropped window views.' },
            { id: 'image_resizer', name: 'Image Resizer', icon: 'photo_size_select_large', desc: 'Bulk image resizing utility.' },
            { id: 'keyboard_manager', name: 'Keyboard Manager', icon: 'keyboard', desc: 'Remap keys and shortcuts.' },
            { id: 'power_rename', name: 'PowerRename', icon: 'drive_file_rename_outline', desc: 'Advanced bulk file renaming.' },
            { id: 'quick_accent', name: 'Quick Accent', icon: 'text_fields', desc: 'Easy accented character typing.' },
            { id: 'screen_ruler', name: 'Screen Ruler', icon: 'straighten', desc: 'Measure pixels on screen.' },
            { id: 'shortcut_guide', name: 'Shortcut Guide', icon: 'help_outline', desc: 'Overlay for common shortcuts.' },
            { id: 'text_extractor', name: 'Text Extractor', icon: 'type_specimen', desc: 'OCR text extraction from images.' },
            { id: 'zoom_it', name: 'ZoomIt', icon: 'zoom_in', desc: 'Screen zoom and annotation.' }
        ];

        // Sort tools alphabetically by name
        tools.sort((a, b) => a.name.localeCompare(b.name));

        const navItems = [
            { id: 'dashboard', name: 'Dashboard', icon: 'dashboard', category: 'General' },
            ...tools.map(t => ({ ...t, category: 'Tools' })),
            { id: 'settings', name: 'Settings', icon: 'settings', category: 'System' }
        ];

        let activeTab = 'dashboard';

        function renderSidebar() {
            const sidebar = document.getElementById('sidebar');
            let html = '';
            let currentCategory = '';

            navItems.forEach(item => {
                if (item.category !== currentCategory) {
                    currentCategory = item.category;
                    html += `<div class="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-6 mb-2 ml-2">${currentCategory}</div>`;
                }
                html += `
                    <div class="sidebar-item ${item.id === activeTab ? 'active' : ''}" onclick="navigateTo('${item.id}')">
                        <i class="material-icons">${item.icon}</i>
                        <span class="text-sm">${item.name}</span>
                    </div>
                `;
            });
            sidebar.innerHTML = html;
        }

        async function navigateTo(id) {
            activeTab = id;
            document.getElementById('content-scroll').scrollTop = 0;
            renderSidebar();
            renderContent();
        }

        async function renderContent() {
            const content = document.getElementById('content');
            if (activeTab === 'dashboard') {
                const res = await fetch('/api/system');
                const info = await res.json();
                content.innerHTML = `
                    <div class="mb-10">
                        <h2 class="text-4xl font-bold mb-2">Dashboard</h2>
                        <p class="text-slate-400 text-lg">Welcome to AddToys. Your system is optimized and ready.</p>
                    </div>
                    
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                        <div class="gtk-card flex items-center gap-5">
                            <div class="w-12 h-12 rounded-full bg-emerald-500/10 flex items-center justify-center">
                                <i class="material-icons text-emerald-400">cpu</i>
                            </div>
                            <div>
                                <p class="text-[10px] font-bold text-slate-500 uppercase tracking-wider">CPU Load</p>
                                <p class="text-2xl font-bold">${info.cpu_usage}</p>
                            </div>
                        </div>
                        <div class="gtk-card flex items-center gap-5">
                            <div class="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center">
                                <i class="material-icons text-blue-400">memory</i>
                            </div>
                            <div>
                                <p class="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Memory</p>
                                <p class="text-2xl font-bold">${info.memory_usage}</p>
                            </div>
                        </div>
                        <div class="gtk-card flex items-center gap-5">
                            <div class="w-12 h-12 rounded-full bg-purple-500/10 flex items-center justify-center">
                                <i class="material-icons text-purple-400">schedule</i>
                            </div>
                            <div>
                                <p class="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Uptime</p>
                                <p class="text-2xl font-bold">${info.uptime}</p>
                            </div>
                        </div>
                    </div>

                    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <div class="gtk-card">
                            <h3 class="text-xl font-bold mb-6 flex items-center gap-2">
                                <i class="material-icons text-emerald-400">info</i> System Info
                            </h3>
                            <div class="space-y-5">
                                <div class="flex justify-between border-b border-white/5 pb-3">
                                    <span class="text-slate-400">OS Distribution</span>
                                    <span class="font-medium">${info.os}</span>
                                </div>
                                <div class="flex justify-between border-b border-white/5 pb-3">
                                    <span class="text-slate-400">Kernel Version</span>
                                    <span class="font-medium">${info.kernel}</span>
                                </div>
                                <div class="flex justify-between">
                                    <span class="text-slate-400">Architecture</span>
                                    <span class="font-medium">x86_64</span>
                                </div>
                            </div>
                        </div>
                        <div class="gtk-card">
                            <h3 class="text-xl font-bold mb-6 flex items-center gap-2">
                                <i class="material-icons text-emerald-400">bolt</i> Quick Actions
                            </h3>
                            <div class="grid grid-cols-2 gap-3">
                                <button class="p-3 bg-slate-800 hover:bg-slate-700 rounded-lg text-xs font-bold transition-colors">RESCAN MODULES</button>
                                <button class="p-3 bg-slate-800 hover:bg-slate-700 rounded-lg text-xs font-bold transition-colors">CLEAR CLIPBOARD</button>
                                <button class="p-3 bg-slate-800 hover:bg-slate-700 rounded-lg text-xs font-bold transition-colors">RESTART ADDZONES</button>
                                <button class="p-3 bg-emerald-600 hover:bg-emerald-500 rounded-lg text-xs font-bold transition-colors">UPDATE ALL</button>
                            </div>
                        </div>
                    </div>
                `;
            } else if (activeTab === 'settings') {
                content.innerHTML = `
                    <div class="mb-10">
                        <h2 class="text-4xl font-bold mb-2">Settings</h2>
                        <p class="text-slate-400 text-lg">Global configuration for the AddToys suite.</p>
                    </div>
                    
                    <div class="space-y-8">
                        <div class="gtk-card">
                            <h3 class="text-xl font-bold mb-6">General</h3>
                            <div class="space-y-6">
                                <div class="flex items-center justify-between">
                                    <div>
                                        <p class="font-semibold">Run at startup</p>
                                        <p class="text-sm text-slate-400">Automatically start AddToys when you log in.</p>
                                    </div>
                                    <div class="w-12 h-6 bg-emerald-500 rounded-full relative cursor-pointer">
                                        <div class="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                                    </div>
                                </div>
                                <div class="flex items-center justify-between">
                                    <div>
                                        <p class="font-semibold">Check for updates</p>
                                        <p class="text-sm text-slate-400">Keep your tools up to date automatically.</p>
                                    </div>
                                    <div class="w-12 h-6 bg-emerald-500 rounded-full relative cursor-pointer">
                                        <div class="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="gtk-card">
                            <h3 class="text-xl font-bold mb-6">Appearance</h3>
                            <div class="space-y-6">
                                <div class="flex items-center justify-between">
                                    <div>
                                        <p class="font-semibold">App Theme</p>
                                        <p class="text-sm text-slate-400">Choose between light, dark, or system default.</p>
                                    </div>
                                    <select class="bg-slate-800 border border-slate-700 rounded px-3 py-1 text-sm outline-none">
                                        <option>Dark (Default)</option>
                                        <option>Light</option>
                                        <option>System</option>
                                    </select>
                                </div>
                                <div class="flex items-center justify-between">
                                    <div>
                                        <p class="font-semibold">Accent Color</p>
                                        <p class="text-sm text-slate-400">Primary color for buttons and highlights.</p>
                                    </div>
                                    <div class="flex gap-2">
                                        <div class="w-6 h-6 rounded-full bg-emerald-500 border-2 border-white"></div>
                                        <div class="w-6 h-6 rounded-full bg-blue-500"></div>
                                        <div class="w-6 h-6 rounded-full bg-purple-500"></div>
                                        <div class="w-6 h-6 rounded-full bg-orange-500"></div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="gtk-card border-emerald-500/30">
                            <h3 class="text-xl font-bold mb-4">About AddToys</h3>
                            <p class="text-slate-400 text-sm leading-relaxed mb-6">
                                AddToys is a 100% offline productivity suite for Linux. 
                                In this preview, we use a Python-powered web interface for compatibility. 
                                For native desktop deployment, the core logic integrates seamlessly with <strong>GTK (PyGObject)</strong> or <strong>Qt</strong>, ensuring a zero-dependency, local-only experience.
                            </p>
                            <div class="flex gap-4">
                                <button class="px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded text-xs font-bold transition-colors">VIEW LICENSE</button>
                                <button class="px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded text-xs font-bold transition-colors">DOCUMENTATION</button>
                            </div>
                        </div>
                    </div>
                `;
            } else {
                const item = navItems.find(i => i.id === activeTab);
                content.innerHTML = `
                    <div class="mb-10">
                        <div class="flex items-center gap-4 mb-2">
                            <div class="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center">
                                <i class="material-icons text-emerald-400 text-3xl">${item.icon}</i>
                            </div>
                            <h2 class="text-4xl font-bold">${item.name}</h2>
                        </div>
                        <p class="text-slate-400 text-lg">${item.desc}</p>
                    </div>
                    
                    <div class="gtk-card mb-8">
                        <div class="flex items-center justify-between mb-8">
                            <h3 class="text-xl font-bold">Module Status</h3>
                            <div class="flex items-center gap-2 px-3 py-1 bg-emerald-500/10 text-emerald-400 rounded-full text-xs font-bold">
                                <span class="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>
                                ENABLED
                            </div>
                        </div>
                        
                        <div class="space-y-6">
                            <div class="p-5 bg-slate-900/50 rounded-xl border border-white/5">
                                <p class="text-slate-300 mb-4">This module is running as a local Python background service. It does not require internet access or external APIs.</p>
                                <div class="flex gap-3">
                                    <button class="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 rounded text-xs font-bold transition-colors">ACTIVATE NOW</button>
                                    <button class="px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded text-xs font-bold transition-colors">CONFIGURE HOTKEY</button>
                                </div>
                            </div>

                            <div class="grid grid-cols-2 gap-6">
                                <div>
                                    <p class="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3">Resource Usage</p>
                                    <div class="flex items-center gap-4">
                                        <div class="flex-1 h-2 bg-slate-800 rounded-full overflow-hidden">
                                            <div class="h-full bg-emerald-400" style="width: 15%"></div>
                                        </div>
                                        <span class="text-xs font-bold">1.2 MB RAM</span>
                                    </div>
                                </div>
                                <div>
                                    <p class="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3">Last Active</p>
                                    <p class="text-sm font-medium">Just now</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="gtk-card bg-blue-500/5 border-blue-500/20">
                        <h4 class="font-bold text-blue-400 mb-2 flex items-center gap-2">
                            <i class="material-icons text-sm">info</i> Pro Tip
                        </h4>
                        <p class="text-sm text-blue-200/70">
                            You can customize the behavior of <strong>${item.name}</strong> in the global settings or by editing the module configuration file locally at <code class="bg-white/10 px-1 rounded">~/.config/addtoys/${item.id}.json</code>.
                        </p>
                    </div>
                `;
            }
        }

        navigateTo('dashboard');
    </script>
</body>
</html>
        """

if __name__ == "__main__":
    with socketserver.TCPServer(("", PORT), AddToysHandler) as httpd:
        print(f"AddToys running at http://localhost:{PORT}")
        httpd.serve_forever()
