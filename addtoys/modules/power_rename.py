import os
import re
from PyQt6.QtWidgets import (QDialog, QVBoxLayout, QHBoxLayout, QLabel, 
                             QLineEdit, QPushButton, QListWidget, QFileDialog,
                             QMessageBox)

class PowerRenameDialog(QDialog):
    def __init__(self, parent=None):
        super().__init__(parent)
        self.setWindowTitle("PowerRename")
        self.setMinimumSize(600, 400)
        self.files = []
        self.setup_ui()

    def setup_ui(self):
        layout = QVBoxLayout(self)
        
        # Search/Replace
        search_layout = QHBoxLayout()
        self.search_input = QLineEdit()
        self.search_input.setPlaceholderText("Search for...")
        self.search_input.textChanged.connect(self.update_preview)
        search_layout.addWidget(QLabel("Search:"))
        search_layout.addWidget(self.search_input)
        layout.addLayout(search_layout)

        replace_layout = QHBoxLayout()
        self.replace_input = QLineEdit()
        self.replace_input.setPlaceholderText("Replace with...")
        self.replace_input.textChanged.connect(self.update_preview)
        replace_layout.addWidget(QLabel("Replace:"))
        replace_layout.addWidget(self.replace_input)
        layout.addLayout(replace_layout)

        # File List
        self.file_list = QListWidget()
        layout.addWidget(self.file_list)

        # Buttons
        btn_layout = QHBoxLayout()
        add_btn = QPushButton("Add Files")
        add_btn.clicked.connect(self.add_files)
        rename_btn = QPushButton("Rename")
        rename_btn.setStyleSheet("background-color: #10b981; color: white; font-weight: bold;")
        rename_btn.clicked.connect(self.do_rename)
        
        btn_layout.addWidget(add_btn)
        btn_layout.addStretch()
        btn_layout.addWidget(rename_btn)
        layout.addLayout(btn_layout)

    def add_files(self):
        files, _ = QFileDialog.getOpenFileNames(self, "Select Files to Rename")
        if files:
            self.files = files
            self.update_preview()

    def update_preview(self):
        self.file_list.clear()
        search_term = self.search_input.text()
        replace_term = self.replace_input.text()
        
        for f in self.files:
            name = os.path.basename(f)
            new_name = name
            if search_term:
                try:
                    new_name = re.sub(search_term, replace_term, name)
                except re.error:
                    new_name = name
            
            self.file_list.addItem(f"{name} -> {new_name}")

    def do_rename(self):
        search_term = self.search_input.text()
        replace_term = self.replace_input.text()
        
        if not search_term:
            QMessageBox.warning(self, "Warning", "Please enter a search term.")
            return

        success_count = 0
        for f in self.files:
            dir_path = os.path.dirname(f)
            name = os.path.basename(f)
            try:
                new_name = re.sub(search_term, replace_term, name)
                new_path = os.path.join(dir_path, new_name)
                os.rename(f, new_path)
                success_count += 1
            except Exception as e:
                print(f"Error renaming {name}: {e}")

        QMessageBox.information(self, "Success", f"Successfully renamed {success_count} files.")
        self.files = []
        self.update_preview()
