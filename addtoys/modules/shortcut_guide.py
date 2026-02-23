from PyQt6.QtWidgets import QWidget, QVBoxLayout, QLabel, QHBoxLayout, QFrame
from PyQt6.QtCore import Qt
from PyQt6.QtGui import QColor

class ShortcutGuide(QWidget):
    def __init__(self):
        super().__init__()
        self.setWindowFlags(Qt.WindowType.FramelessWindowHint | Qt.WindowType.WindowStaysOnTopHint | Qt.WindowType.Tool)
        self.setAttribute(Qt.WidgetAttribute.WA_TranslucentBackground)
        self.setWindowState(Qt.WindowState.WindowFullScreen)
        
        layout = QVBoxLayout(self)
        layout.setAlignment(Qt.AlignmentFlag.AlignCenter)
        
        container = QFrame()
        container.setStyleSheet("background-color: rgba(15, 23, 42, 0.9); border: 2px solid #10b981; border-radius: 20px; padding: 40px;")
        container_layout = QVBoxLayout(container)
        
        title = QLabel("AddToys Shortcut Guide")
        title.setStyleSheet("font-size: 32px; font-weight: bold; color: white; margin-bottom: 20px;")
        container_layout.addWidget(title)
        
        shortcuts = [
            ("Alt + Space", "AddRun (Launcher)"),
            ("Win + V", "Clipboard History"),
            ("Win + Shift + C", "Color Picker"),
            ("Win + Shift + T", "Text Extractor"),
            ("Win + Shift + R", "Screen Ruler"),
            ("Win + K", "Keyboard Manager"),
            ("Esc", "Close Guide / Tool")
        ]
        
        for key, desc in shortcuts:
            row = QHBoxLayout()
            k = QLabel(key)
            k.setStyleSheet("background-color: #334155; color: #10b981; padding: 5px 10px; border-radius: 5px; font-weight: bold; min-width: 150px;")
            d = QLabel(desc)
            d.setStyleSheet("color: #94a3b8; font-size: 18px;")
            row.addWidget(k)
            row.addWidget(d)
            container_layout.addLayout(row)
            
        layout.addWidget(container)
        self.show()

    def keyPressEvent(self, event):
        self.close()

    def mousePressEvent(self, event):
        self.close()
