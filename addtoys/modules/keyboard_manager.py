from PyQt6.QtWidgets import QDialog, QVBoxLayout, QLabel, QListWidget, QPushButton, QHBoxLayout
from PyQt6.QtCore import Qt

class KeyboardManager(QDialog):
    def __init__(self, parent=None):
        super().__init__(parent)
        self.setWindowTitle("Keyboard Manager")
        self.setMinimumSize(500, 400)
        self.setup_ui()

    def setup_ui(self):
        layout = QVBoxLayout(self)
        layout.addWidget(QLabel("Manage your key remappings and shortcuts."))
        
        self.remap_list = QListWidget()
        self.remap_list.addItem("Caps Lock -> Escape")
        self.remap_list.addItem("Alt + Tab -> Super + Tab")
        layout.addWidget(self.remap_list)
        
        btn_layout = QHBoxLayout()
        add_btn = QPushButton("Add Remapping")
        btn_layout.addWidget(add_btn)
        layout.addLayout(btn_layout)
        
        layout.addWidget(QLabel("Note: Remappings are applied using xmodmap/setxkbmap."))
