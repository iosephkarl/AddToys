import os
from PyQt6.QtWidgets import (QDialog, QVBoxLayout, QHBoxLayout, QLabel, 
                             QPushButton, QFileDialog, QSpinBox, QMessageBox,
                             QListWidget)
from PyQt6.QtCore import Qt
from PIL import Image

class ImageResizerDialog(QDialog):
    def __init__(self, parent=None):
        super().__init__(parent)
        self.setWindowTitle("Image Resizer")
        self.setMinimumSize(500, 400)
        self.files = []
        self.setup_ui()

    def setup_ui(self):
        layout = QVBoxLayout(self)
        
        layout.addWidget(QLabel("Select images to resize:"))
        self.file_list = QListWidget()
        layout.addWidget(self.file_list)
        
        btn_layout = QHBoxLayout()
        add_btn = QPushButton("Add Images")
        add_btn.clicked.connect(self.add_images)
        btn_layout.addWidget(add_btn)
        layout.addLayout(btn_layout)
        
        layout.addSpacing(20)
        
        size_layout = QHBoxLayout()
        size_layout.addWidget(QLabel("Width:"))
        self.width_spin = QSpinBox()
        self.width_spin.setRange(1, 10000)
        self.width_spin.setValue(1920)
        size_layout.addWidget(self.width_spin)
        
        size_layout.addWidget(QLabel("Height:"))
        self.height_spin = QSpinBox()
        self.height_spin.setRange(1, 10000)
        self.height_spin.setValue(1080)
        size_layout.addWidget(self.height_spin)
        layout.addLayout(size_layout)
        
        self.resize_btn = QPushButton("Resize All")
        self.resize_btn.setStyleSheet("background-color: #10b981; color: white; font-weight: bold; padding: 10px;")
        self.resize_btn.clicked.connect(self.process_images)
        layout.addWidget(self.resize_btn)

    def add_images(self):
        files, _ = QFileDialog.getOpenFileNames(self, "Select Images", "", "Images (*.png *.jpg *.jpeg *.webp)")
        if files:
            self.files.extend(files)
            for f in files:
                self.file_list.addItem(os.path.basename(f))

    def process_images(self):
        if not self.files:
            QMessageBox.warning(self, "Warning", "No images selected.")
            return
            
        target_dir = QFileDialog.getExistingDirectory(self, "Select Output Directory")
        if not target_dir:
            return
            
        width = self.width_spin.value()
        height = self.height_spin.value()
        
        success = 0
        for f in self.files:
            try:
                with Image.open(f) as img:
                    img_resized = img.resize((width, height), Image.Resampling.LANCZOS)
                    name = os.path.basename(f)
                    img_resized.save(os.path.join(target_dir, f"resized_{name}"))
                    success += 1
            except Exception as e:
                print(f"Error resizing {f}: {e}")
                
        QMessageBox.information(self, "Success", f"Successfully resized {success} images.")
        self.files = []
        self.file_list.clear()
