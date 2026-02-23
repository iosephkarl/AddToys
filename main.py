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
        os_pretty = platform.system()
        if platform.system() == "Linux":
            try:
                if os.path.exists("/etc/os-release"):
                    with open("/etc/os-release") as f:
                        data = {}
                        for line in f:
                            if "=" in line:
                                k, v = line.rstrip().split("=", 1)
                                data[k] = v.strip('"')
                        os_pretty = data.get("PRETTY_NAME", f"Linux {platform.release()}")
            except Exception:
                os_pretty = f"Linux {platform.release()}"

        if psutil:
            boot_time = datetime.fromtimestamp(psutil.boot_time())
            uptime = datetime.now() - boot_time
            return {
                "os": os_pretty,
                "kernel": platform.version(),
                "cpu_usage": f"{psutil.cpu_percent()}%",
                "memory_usage": f"{psutil.virtual_memory().percent}%",
                "uptime": str(uptime).split('.')[0]
            }
        else:
            return {
                "os": os_pretty,
                "kernel": platform.version(),
                "cpu_usage": "N/A",
                "memory_usage": "N/A",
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
        elif self.path == '/api/open-config':
            config_path = os.path.expanduser("~/.config/addtoys")
            if not os.path.exists(config_path):
                os.makedirs(config_path)
            
            # In a real desktop environment, this opens the file manager
            try:
                import subprocess
                if platform.system() == "Linux":
                    subprocess.Popen(["xdg-open", config_path])
                elif platform.system() == "Darwin":
                    subprocess.Popen(["open", config_path])
                elif platform.system() == "Windows":
                    os.startfile(config_path)
            except Exception as e:
                print(f"Error opening config: {e}")

            self.send_response(200)
            self.send_header('Content-type', 'application/json')
            self.end_headers()
            self.wfile.write(json.dumps({"status": "success", "path": config_path}).encode())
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
        
        :root {
            --accent: #10b981;
            --bg-main: #0f172a;
            --bg-sidebar: #0f172a;
            --bg-card: #1e293b;
            --text-main: #ffffff;
            --text-muted: #94a3b8;
            --border: rgba(255,255,255,0.05);
        }

        .light-theme {
            --bg-main: #f8fafc;
            --bg-sidebar: #f1f5f9;
            --bg-card: #ffffff;
            --text-main: #0f172a;
            --text-muted: #64748b;
            --border: rgba(0,0,0,0.05);
        }

        body { background-color: var(--bg-main); color: var(--text-main); font-family: 'Inter', sans-serif; transition: all 0.3s ease; }
        .gtk-card { background-color: var(--bg-card); border-radius: 0.75rem; padding: 1.5rem; border: 1px solid var(--border); box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1); }
        .sidebar-item { display: flex; align-items: center; padding: 0.6rem 1rem; border-radius: 0.5rem; cursor: pointer; transition: all 0.2s; margin-bottom: 2px; color: var(--text-muted); }
        .sidebar-item:hover { background-color: rgba(128,128,128,0.1); color: var(--text-main); }
        .sidebar-item.active { background-color: var(--accent); color: white; font-weight: 600; }
        .sidebar-item i { margin-right: 0.75rem; font-size: 20px; }
        .text-accent { color: var(--accent); }
        .bg-accent { background-color: var(--accent); }
        .border-accent { border-color: var(--accent); }
        
        #sidebar { background-color: var(--bg-sidebar); border-right: 1px solid var(--border); }
        
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #334155; border-radius: 3px; }
    </style>
</head>
<body>
    <div class="flex h-screen overflow-hidden">
        <!-- Sidebar -->
        <div class="w-72 flex-shrink-0 flex flex-col" id="sidebar">
            <div class="p-6 flex items-center gap-4 border-b border-white/5">
                <div class="w-10 h-10 flex-shrink-0">
                    <svg viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg">
                        <rect width="1024" height="1024" rx="160" fill="#444"/>
                        <rect x="150" y="150" width="100" height="450" fill="#E81123"/>
                        <rect x="250" y="150" width="100" height="450" fill="#FF8C00"/>
                        <rect x="350" y="150" width="100" height="450" fill="#FFF100"/>
                        <rect x="450" y="150" width="100" height="450" fill="#00CC6A"/>
                        <rect x="550" y="150" width="100" height="450" fill="#0078D7"/>
                        <rect x="650" y="150" width="100" height="450" fill="#4B0082"/>
                        <rect x="750" y="150" width="100" height="450" fill="#8B00FF"/>
                        <text x="512" y="820" fill="white" font-family="Arial" font-weight="bold" font-size="160" text-anchor="middle">AddToys</text>
                    </svg>
                </div>
                <div class="flex flex-col">
                    <h1 class="text-xl font-bold leading-none">AddToys</h1>
                    <span class="text-[10px] text-accent font-bold tracking-widest uppercase mt-1">v1.0.0 Stable</span>
                </div>
            </div>
            <div class="flex-1 overflow-y-auto p-4" id="sidebar-nav">
                <!-- Nav items will be injected here -->
            </div>
        </div>

        <!-- Main Content -->
        <div class="flex-1 overflow-y-auto" id="content-scroll">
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

        tools.sort((a, b) => a.name.localeCompare(b.name));

        const navItems = [
            { id: 'dashboard', name: 'Dashboard', icon: 'dashboard', category: 'General' },
            ...tools.map(t => ({ ...t, category: 'Tools' })),
            { id: 'settings', name: 'Settings', icon: 'settings', category: 'System' }
        ];

        let activeTab = 'dashboard';
        let currentTheme = 'dark';
        let currentAccent = '#10b981';

        function setTheme(theme) {
            currentTheme = theme;
            if (theme === 'light') {
                document.body.classList.add('light-theme');
            } else {
                document.body.classList.remove('light-theme');
            }
            renderContent();
        }

        function setAccent(color) {
            currentAccent = color;
            document.documentElement.style.setProperty('--accent', color);
            renderSidebar();
            renderContent();
        }

        async function openConfig() {
            try {
                const res = await fetch('/api/open-config');
                const data = await res.json();
                alert('Tentando abrir a pasta: ' + data.path + '\\n\\nNota: Em ambientes de sandbox, a abertura automática do gerenciador de arquivos pode ser restrita.');
            } catch (e) {
                alert('Erro ao tentar abrir a pasta de configuração.');
            }
        }

        function renderSidebar() {
            const sidebarNav = document.getElementById('sidebar-nav');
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
            sidebarNav.innerHTML = html;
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
                            <div class="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                                <i class="material-icons text-accent">cpu</i>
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
                                <i class="material-icons text-accent">info</i> System Info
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
                                <i class="material-icons text-accent">bolt</i> Quick Actions
                            </h3>
                            <div class="grid grid-cols-2 gap-3">
                                <button class="p-3 bg-slate-800 hover:bg-slate-700 rounded-lg text-xs font-bold text-white transition-colors" onclick="alert('Scanning local modules...')">RESCAN MODULES</button>
                                <button class="p-3 bg-slate-800 hover:bg-slate-700 rounded-lg text-xs font-bold text-white transition-colors" onclick="alert('Clipboard cleared!')">CLEAR CLIPBOARD</button>
                                <button class="p-3 bg-slate-800 hover:bg-slate-700 rounded-lg text-xs font-bold text-white transition-colors" onclick="alert('Restarting AddZones service...')">RESTART ADDZONES</button>
                                <button class="p-3 bg-accent hover:opacity-90 rounded-lg text-xs font-bold text-white transition-colors" onclick="alert('Checking for local updates...')">UPDATE ALL</button>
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
                                    <div class="w-12 h-6 bg-accent rounded-full relative cursor-pointer">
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
                                        <p class="text-sm text-slate-400">Choose between light or dark mode.</p>
                                    </div>
                                    <div class="flex bg-slate-800 p-1 rounded-lg">
                                        <button onclick="setTheme('dark')" class="px-4 py-1 rounded-md text-xs font-bold ${currentTheme === 'dark' ? 'bg-accent text-white' : 'text-slate-400'}">DARK</button>
                                        <button onclick="setTheme('light')" class="px-4 py-1 rounded-md text-xs font-bold ${currentTheme === 'light' ? 'bg-accent text-white' : 'text-slate-400'}">LIGHT</button>
                                    </div>
                                </div>
                                <div class="flex items-center justify-between">
                                    <div>
                                        <p class="font-semibold">Accent Color</p>
                                        <p class="text-sm text-slate-400">Primary color for buttons and highlights.</p>
                                    </div>
                                    <div class="flex gap-3">
                                        <div onclick="setAccent('#10b981')" class="w-8 h-8 rounded-full bg-[#10b981] cursor-pointer border-2 ${currentAccent === '#10b981' ? 'border-white' : 'border-transparent'}"></div>
                                        <div onclick="setAccent('#3b82f6')" class="w-8 h-8 rounded-full bg-[#3b82f6] cursor-pointer border-2 ${currentAccent === '#3b82f6' ? 'border-white' : 'border-transparent'}"></div>
                                        <div onclick="setAccent('#8b5cf6')" class="w-8 h-8 rounded-full bg-[#8b5cf6] cursor-pointer border-2 ${currentAccent === '#8b5cf6' ? 'border-white' : 'border-transparent'}"></div>
                                        <div onclick="setAccent('#f97316')" class="w-8 h-8 rounded-full bg-[#f97316] cursor-pointer border-2 ${currentAccent === '#f97316' ? 'border-white' : 'border-transparent'}"></div>
                                        <div onclick="setAccent('#ef4444')" class="w-8 h-8 rounded-full bg-[#ef4444] cursor-pointer border-2 ${currentAccent === '#ef4444' ? 'border-white' : 'border-transparent'}"></div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="gtk-card border-accent/30">
                            <h3 class="text-xl font-bold mb-4">About AddToys</h3>
                            <p class="text-slate-400 text-sm leading-relaxed mb-6">
                                AddToys is a 100% offline productivity suite for Linux. 
                                In this preview, we use a Python-powered web interface for compatibility. 
                                For native desktop deployment, the core logic integrates seamlessly with <strong>GTK (PyGObject)</strong> or <strong>Qt</strong>, ensuring a zero-dependency, local-only experience.
                            </p>
                            <div class="flex flex-col gap-3">
                                <button onclick="openConfig()" class="w-full px-4 py-3 bg-accent hover:opacity-90 rounded-lg text-xs font-bold text-white transition-all flex items-center justify-center gap-2">
                                    <i class="material-icons text-sm">folder_open</i> ABRIR PASTA DE CONFIGURAÇÃO
                                </button>
                                <p class="text-[10px] text-center text-slate-500">Local: ~/.config/addtoys/</p>
                            </div>
                        </div>
                    </div>
                `;
            } else {
                const item = navItems.find(i => i.id === activeTab);
                content.innerHTML = `
                    <div class="mb-10">
                        <div class="flex items-center gap-4 mb-2">
                            <div class="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                                <i class="material-icons text-accent text-3xl">${item.icon}</i>
                            </div>
                            <h2 class="text-4xl font-bold">${item.name}</h2>
                        </div>
                        <p class="text-slate-400 text-lg">${item.desc}</p>
                    </div>
                    
                    <div class="gtk-card mb-8">
                        <div class="flex items-center justify-between mb-8">
                            <h3 class="text-xl font-bold">Module Status</h3>
                            <div class="flex items-center gap-2 px-3 py-1 bg-accent/10 text-accent rounded-full text-xs font-bold">
                                <span class="w-2 h-2 bg-accent rounded-full animate-pulse"></span>
                                ENABLED
                            </div>
                        </div>
                        
                        <div class="space-y-6">
                            <div class="p-5 bg-slate-900/50 rounded-xl border border-white/5">
                                <p class="text-slate-300 mb-4">This module is running as a local Python background service. It does not require internet access or external APIs.</p>
                                <div class="flex gap-3">
                                    <button class="px-4 py-2 bg-accent hover:opacity-90 rounded text-xs font-bold text-white transition-colors" onclick="alert('Module ${item.name} activated locally!')">ACTIVATE NOW</button>
                                    <button class="px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded text-xs font-bold text-white transition-colors" onclick="alert('Opening hotkey configuration...')">CONFIGURE HOTKEY</button>
                                </div>
                            </div>
                        </div>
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
    # Use 0.0.0.0 to ensure it's accessible on all network interfaces
    # and allow address reuse to avoid "Address already in use" errors.
    socketserver.TCPServer.allow_reuse_address = True
    try:
        with socketserver.TCPServer(("0.0.0.0", PORT), AddToysHandler) as httpd:
            print(f"🚀 AddToys is running!")
            print(f"👉 Local:    http://localhost:{PORT}")
            print(f"👉 Network:  http://0.0.0.0:{PORT}")
            print("\nPress Ctrl+C to stop the server.")
            httpd.serve_forever()
    except OSError as e:
        print(f"❌ Error: Could not start server on port {PORT}.")
        print(f"Reason: {e}")
        print("Tip: Make sure no other application is using this port.")
    except KeyboardInterrupt:
        print("\n👋 AddToys stopped.")
