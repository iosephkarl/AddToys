#!/usr/bin/env python3
import sys
import os
import json
import platform
import subprocess
from PyQt6.QtWidgets import (QApplication, QMainWindow, QSystemTrayIcon, QMenu, 
                             QWidget, QVBoxLayout, QHBoxLayout, QLabel, 
                             QPushButton, QStackedWidget, QListWidget, 
                             QListWidgetItem, QFrame, QCheckBox, QScrollArea,
                             QMessageBox, QSizePolicy)
from PyQt6.QtGui import QIcon, QAction, QPixmap, QColor, QFont
from PyQt6.QtCore import Qt, QSize, pyqtSignal, QTimer
from addtoys.resources import ICON_SVG
from addtoys.modules.clipboard_daemon import ClipboardMonitor
from addtoys.modules.clipboard import ClipboardManager

# Ensure the local modules are importable
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

class ToolModule:
    """Base class for all AddToys modules"""
    def __init__(self, name, icon, description):
        self.name = name
        self.icon = icon
        self.description = description
        self.enabled = True

class AddToysMainWindow(QMainWindow):
    def __init__(self):
        super().__init__()
        self.setWindowTitle("AddToys Settings")
        self.setMinimumSize(1000, 700)
        
        # Set Window Icon from integrated SVG
        icon_pixmap = QPixmap()
        icon_pixmap.loadFromData(ICON_SVG.encode('utf-8'))
        self.setWindowIcon(QIcon(icon_pixmap))
        
        # Initialize Backend
        self.clipboard_manager = ClipboardManager()
        self.clipboard_monitor = ClipboardMonitor()
        self.clipboard_monitor.clipboard_changed.connect(self.clipboard_manager.add_to_history)
        self.clipboard_monitor.start()
        
        self.setup_ui()
        self.load_theme()
        
        # Dashboard Update Timer
        self.stats_timer = QTimer()
        self.stats_timer.timeout.connect(self.update_dashboard_stats)
        self.stats_timer.start(2000) # Update every 2 seconds

    def setup_ui(self):
        central_widget = QWidget()
        self.setCentralWidget(central_widget)
        main_layout = QHBoxLayout(central_widget)
        main_layout.setContentsMargins(0, 0, 0, 0)
        main_layout.setSpacing(0)

        # Sidebar
        self.sidebar = QListWidget()
        self.sidebar.setFixedWidth(250)
        self.sidebar.setObjectName("sidebar")
        self.sidebar.setIconSize(QSize(24, 24))
        main_layout.addWidget(self.sidebar)

        # Content Area
        self.content_stack = QStackedWidget()
        main_layout.addWidget(self.content_stack)

        # Add items to sidebar and stack
        self.add_sidebar_item("Dashboard", "dashboard", self.create_dashboard_page())
        
        # Tools (Sorted Alphabetically)
        self.tools = [
            ("AddRun", "search", "Quick launcher for apps and files."),
            ("AddZones", "grid_view", "Window layout manager."),
            ("Always On Top", "push_pin", "Pin windows to stay above others."),
            ("Clipboard History", "content_paste", "Track and manage clipboard items."),
            ("Color Picker", "colorize", "System-wide color selection tool."),
            ("Crop and Lock", "crop", "Create cropped window views."),
            ("Image Resizer", "photo_size_select_large", "Bulk image resizing utility."),
            ("Keyboard Manager", "keyboard", "Remap keys and shortcuts."),
            ("PowerRename", "drive_file_rename_outline", "Advanced bulk file renaming."),
            ("Quick Accent", "text_fields", "Easy accented character typing."),
            ("Screen Ruler", "straighten", "Measure pixels on screen."),
            ("Shortcut Guide", "help_outline", "Overlay for common shortcuts."),
            ("Text Extractor", "type_specimen", "OCR text extraction from images."),
            ("ZoomIt", "zoom_in", "Screen zoom and annotation.")
        ]
        self.tools.sort(key=lambda x: x[0])
        
        for name, icon, desc in self.tools:
            self.add_sidebar_item(name, icon, self.create_tool_page(name, desc))

        self.add_sidebar_item("Settings", "settings", self.create_settings_page())

        self.sidebar.currentRowChanged.connect(self.content_stack.setCurrentIndex)
        self.sidebar.setCurrentRow(0)

    def add_sidebar_item(self, name, icon_name, page):
        item = QListWidgetItem(name)
        # In a real app, we'd load actual icons. Here we use text placeholders for now.
        self.sidebar.addItem(item)
        self.content_stack.addWidget(page)

    def create_dashboard_page(self):
        page = QWidget()
        layout = QVBoxLayout(page)
        layout.setContentsMargins(40, 40, 40, 40)
        
        header_layout = QHBoxLayout()
        
        # Logo in Dashboard
        logo_label = QLabel()
        logo_pixmap = QPixmap()
        logo_pixmap.loadFromData(ICON_SVG.encode('utf-8'))
        logo_label.setPixmap(logo_pixmap.scaled(80, 80, Qt.AspectRatioMode.KeepAspectRatio, Qt.TransformationMode.SmoothTransformation))
        header_layout.addWidget(logo_label)
        
        title_vbox = QVBoxLayout()
        title = QLabel("Dashboard")
        title.setStyleSheet("font-size: 32px; font-weight: bold; color: white;")
        title_vbox.addWidget(title)
        
        subtitle = QLabel("Welcome to AddToys. Your system is optimized and ready.")
        subtitle.setStyleSheet("font-size: 16px; color: #94a3b8;")
        title_vbox.addWidget(subtitle)
        header_layout.addLayout(title_vbox)
        header_layout.addStretch()
        
        layout.addLayout(header_layout)
        layout.addSpacing(40)
        
        # Stats Grid
        self.stats_layout = QHBoxLayout()
        self.stat_cards = {}
        
        for label in ["CPU", "RAM", "Uptime"]:
            card = QFrame()
            card.setStyleSheet("background-color: #1e293b; border-radius: 12px; padding: 25px; border: 1px solid #334155;")
            card_layout = QVBoxLayout(card)
            l = QLabel(label)
            l.setStyleSheet("color: #94a3b8; font-size: 14px; font-weight: bold; text-transform: uppercase; letter-spacing: 1px;")
            v = QLabel("Loading...")
            v.setStyleSheet("font-size: 28px; font-weight: bold; color: #10b981;")
            card_layout.addWidget(l)
            card_layout.addWidget(v)
            self.stats_layout.addWidget(card)
            self.stat_cards[label] = v
            
        layout.addLayout(self.stats_layout)
        
        # Quick Actions
        layout.addSpacing(40)
        actions_label = QLabel("Quick Status")
        actions_label.setStyleSheet("font-size: 20px; font-weight: bold; color: white;")
        layout.addWidget(actions_label)
        
        status_box = QFrame()
        status_box.setStyleSheet("background-color: #1e293b; border-radius: 12px; padding: 20px; border: 1px solid #334155;")
        status_box_layout = QVBoxLayout(status_box)
        
        self.daemon_status = QLabel("● Backend Service: Running")
        self.daemon_status.setStyleSheet("color: #10b981; font-weight: bold;")
        status_box_layout.addWidget(self.daemon_status)
        
        layout.addWidget(status_box)
        
        layout.addStretch()
        return page

    def update_dashboard_stats(self):
        try:
            import psutil
            import time
            from datetime import datetime
            
            cpu = f"{psutil.cpu_percent()}%"
            ram = f"{psutil.virtual_memory().percent}%"
            
            boot_time = datetime.fromtimestamp(psutil.boot_time())
            uptime = datetime.now() - boot_time
            uptime_str = str(uptime).split('.')[0]
            
            if hasattr(self, 'stat_cards'):
                self.stat_cards["CPU"].setText(cpu)
                self.stat_cards["RAM"].setText(ram)
                self.stat_cards["Uptime"].setText(uptime_str)
        except Exception as e:
            print(f"Stats update error: {e}")

    def create_tool_page(self, name, description):
        page = QWidget()
        layout = QVBoxLayout(page)
        layout.setContentsMargins(40, 40, 40, 40)
        
        title = QLabel(name)
        title.setStyleSheet("font-size: 32px; font-weight: bold;")
        layout.addWidget(title)
        
        desc = QLabel(description)
        desc.setWordWrap(True)
        desc.setStyleSheet("font-size: 16px; color: #94a3b8;")
        layout.addWidget(desc)
        
        layout.addSpacing(30)
        
        # Status
        status_frame = QFrame()
        status_frame.setStyleSheet("background-color: #1e293b; border-radius: 10px; padding: 20px;")
        status_layout = QHBoxLayout(status_frame)
        status_label = QLabel("Module Enabled")
        status_label.setStyleSheet("font-weight: bold;")
        toggle = QCheckBox()
        toggle.setChecked(True)
        status_layout.addWidget(status_label)
        status_layout.addStretch()
        status_layout.addWidget(toggle)
        layout.addWidget(status_frame)
        
        layout.addSpacing(20)
        
        # Action Button
        btn = QPushButton(f"Launch {name}")
        btn.setStyleSheet("background-color: #10b981; color: white; padding: 12px; font-weight: bold; border-radius: 5px;")
        btn.clicked.connect(lambda: self.launch_tool(name))
        layout.addWidget(btn)
        
        layout.addStretch()
        return page

    def create_settings_page(self):
        page = QWidget()
        layout = QVBoxLayout(page)
        layout.setContentsMargins(40, 40, 40, 40)
        
        title = QLabel("Settings")
        title.setStyleSheet("font-size: 32px; font-weight: bold;")
        layout.addWidget(title)
        
        layout.addSpacing(30)
        
        # Config Folder Button
        config_btn = QPushButton("Open Configuration Folder")
        config_btn.setStyleSheet("background-color: #334155; color: white; padding: 10px; border-radius: 5px;")
        config_btn.clicked.connect(self.open_config_folder)
        layout.addWidget(config_btn)
        
        layout.addStretch()
        return page

    def launch_tool(self, name):
        print(f"Launching {name}...")
        try:
            if name == "AddRun":
                from addtoys.modules.addrun import AddRunDialog
                self.ar = AddRunDialog(self)
                self.ar.show()
            elif name == "AddZones":
                from addtoys.modules.addzones import AddZonesDialog
                self.az = AddZonesDialog(self)
                self.az.show()
            elif name == "Always On Top":
                from addtoys.modules.always_on_top import toggle_always_on_top
                toggle_always_on_top()
            elif name == "Clipboard History":
                from addtoys.modules.clipboard import ClipboardManager
                cm = ClipboardManager()
                history = cm.get_history()
                QMessageBox.information(self, "Clipboard History", "\n".join(history) if history else "History is empty.")
            elif name == "Color Picker":
                from addtoys.modules.colorpicker import ColorPicker
                self.cp = ColorPicker()
                self.cp.show()
            elif name == "Crop and Lock":
                from addtoys.modules.crop_and_lock import CropAndLock
                self.cl = CropAndLock(self)
                self.cl.show()
            elif name == "Image Resizer":
                from addtoys.modules.image_resizer import ImageResizerDialog
                self.ir = ImageResizerDialog(self)
                self.ir.show()
            elif name == "Keyboard Manager":
                from addtoys.modules.keyboard_manager import KeyboardManager
                self.km = KeyboardManager(self)
                self.km.show()
            elif name == "PowerRename":
                from addtoys.modules.power_rename import PowerRenameDialog
                self.pr = PowerRenameDialog(self)
                self.pr.show()
            elif name == "Quick Accent":
                from addtoys.modules.quick_accent import QuickAccent
                self.qa = QuickAccent('a')
                self.qa.show()
            elif name == "Screen Ruler":
                from addtoys.modules.screen_ruler import ScreenRuler
                self.sr = ScreenRuler()
            elif name == "Shortcut Guide":
                from addtoys.modules.shortcut_guide import ShortcutGuide
                self.sg = ShortcutGuide()
            elif name == "Text Extractor":
                from addtoys.modules.text_extractor import TextExtractor
                self.te = TextExtractor()
            elif name == "ZoomIt":
                from addtoys.modules.zoomit import ZoomIt
                self.zi = ZoomIt()
        except ImportError as e:
            QMessageBox.critical(self, "Error", f"Missing dependencies for {name}.\nError: {e}")
        except Exception as e:
            QMessageBox.critical(self, "Error", f"Could not launch {name}.\nError: {e}")

    def open_config_folder(self):
        path = os.path.expanduser("~/.config/addtoys")
        if not os.path.exists(path):
            os.makedirs(path)
        if platform.system() == "Linux":
            subprocess.Popen(["xdg-open", path])

    def load_theme(self):
        self.setStyleSheet("""
            QMainWindow { background-color: #0f172a; }
            #sidebar { 
                background-color: #0f172a; 
                border-right: 1px solid #1e293b; 
                color: #94a3b8; 
                font-size: 14px; 
                outline: none;
            }
            #sidebar::item { 
                padding: 12px 15px; 
                border-radius: 8px; 
                margin: 4px 12px; 
                border: none;
            }
            #sidebar::item:selected { 
                background-color: #10b981; 
                color: white; 
                font-weight: bold;
            }
            #sidebar::item:hover:!selected { 
                background-color: #1e293b; 
                color: white; 
            }
            QLabel { color: white; }
            QCheckBox { color: white; }
            QPushButton#action_btn {
                background-color: #10b981;
                color: white;
                border-radius: 6px;
                padding: 12px;
                font-weight: bold;
                font-size: 14px;
            }
            QPushButton#action_btn:hover {
                background-color: #059669;
            }
        """)

def main():
    app = QApplication(sys.argv)
    
    # Check for CLI arguments (e.g., from .desktop actions)
    if "--open-clipboard" in sys.argv:
        print("Opening Clipboard History...")
        # Implement direct open
    
    window = AddToysMainWindow()
    
    # System Tray
    tray_icon = QSystemTrayIcon(window)
    icon_pixmap = QPixmap()
    icon_pixmap.loadFromData(ICON_SVG.encode('utf-8'))
    tray_icon.setIcon(QIcon(icon_pixmap))
    
    menu = QMenu()
    show_action = QAction("Settings", window)
    show_action.triggered.connect(window.show)
    exit_action = QAction("Exit", window)
    exit_action.triggered.connect(app.quit)
    
    menu.addAction(show_action)
    menu.addSeparator()
    menu.addAction(exit_action)
    
    tray_icon.setContextMenu(menu)
    tray_icon.show()
    
    window.show()
    sys.exit(app.exec())

if __name__ == "__main__":
    main()
