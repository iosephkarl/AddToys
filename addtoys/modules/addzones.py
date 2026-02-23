import subprocess
from PyQt6.QtWidgets import QDialog, QVBoxLayout, QPushButton, QLabel, QHBoxLayout
from PyQt6.QtCore import Qt

class AddZonesDialog(QDialog):
    def __init__(self, parent=None):
        super().__init__(parent)
        self.setWindowTitle("AddZones")
        self.setMinimumSize(400, 300)
        self.setup_ui()

    def setup_ui(self):
        layout = QVBoxLayout(self)
        layout.addWidget(QLabel("Select a layout to snap the active window:"))
        
        # Grid of layout buttons
        grid_layout = QVBoxLayout()
        
        layouts = [
            ("Left Half", "0,0,0,960,1080"),
            ("Right Half", "0,960,0,960,1080"),
            ("Top Half", "0,0,0,1920,540"),
            ("Bottom Half", "0,0,540,1920,540"),
            ("Top Left", "0,0,0,960,540"),
            ("Top Right", "0,960,0,960,540"),
            ("Bottom Left", "0,0,540,960,540"),
            ("Bottom Right", "0,960,540,960,540"),
        ]
        
        for name, cmd in layouts:
            btn = QPushButton(name)
            btn.clicked.connect(lambda checked, c=cmd: self.snap_window(c))
            grid_layout.addWidget(btn)
            
        layout.addLayout(grid_layout)

    def snap_window(self, geometry):
        try:
            # Get active window ID
            result = subprocess.run(['xprop', '-root', '_NET_ACTIVE_WINDOW'], capture_output=True, text=True)
            window_id = result.stdout.split('#')[-1].strip()
            
            if window_id:
                # Remove maximized states first
                subprocess.run(['wmctrl', '-i', '-r', window_id, '-b', 'remove,maximized_vert,maximized_horz'])
                # Move and resize: -e g,x,y,w,h
                subprocess.run(['wmctrl', '-i', '-r', window_id, '-e', geometry])
                self.close()
        except Exception as e:
            print(f"AddZones Error: {e}")
