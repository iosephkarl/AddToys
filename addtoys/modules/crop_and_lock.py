import subprocess
from PyQt6.QtWidgets import QDialog, QVBoxLayout, QLabel, QPushButton, QMessageBox
from PyQt6.QtCore import Qt

class CropAndLock(QDialog):
    def __init__(self, parent=None):
        super().__init__(parent)
        self.setWindowTitle("Crop and Lock")
        self.setMinimumSize(300, 200)
        self.setup_ui()

    def setup_ui(self):
        layout = QVBoxLayout(self)
        layout.addWidget(QLabel("Crop and Lock allows you to focus on a specific part of a window."))
        layout.addWidget(QLabel("Select a window and then the area to crop."))
        
        btn = QPushButton("Start Cropping")
        btn.setStyleSheet("background-color: #10b981; color: white; padding: 10px;")
        btn.clicked.connect(self.start_crop)
        layout.addWidget(btn)

    def start_crop(self):
        # This is a complex tool. For now, we'll use a placeholder message
        # In a full implementation, we'd use a transparent overlay to select a region
        # and then use X11 reparenting or a custom widget to show that region.
        QMessageBox.information(self, "Info", "Select the window you want to crop. (Feature in development for Linux Mint)")
        self.close()
