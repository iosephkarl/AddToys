import os
import subprocess
from PyQt6.QtWidgets import (QDialog, QVBoxLayout, QLineEdit, QListWidget, 
                             QListWidgetItem)
from PyQt6.QtCore import Qt

class AddRunDialog(QDialog):
    def __init__(self, parent=None):
        super().__init__(parent)
        self.setWindowFlags(Qt.WindowType.FramelessWindowHint | Qt.WindowType.WindowStaysOnTopHint)
        self.setMinimumWidth(600)
        self.setup_ui()
        self.apps = self.get_apps()

    def setup_ui(self):
        layout = QVBoxLayout(self)
        self.search_input = QLineEdit()
        self.search_input.setPlaceholderText("Search apps and files...")
        self.search_input.setStyleSheet("font-size: 24px; padding: 10px; border: 2px solid #10b981; border-radius: 5px;")
        self.search_input.textChanged.connect(self.filter_apps)
        layout.addWidget(self.search_input)

        self.results_list = QListWidget()
        self.results_list.setStyleSheet("font-size: 18px; border: none;")
        self.results_list.itemActivated.connect(self.launch_app)
        layout.addWidget(self.results_list)

    def get_apps(self):
        apps = []
        # Search in /usr/bin
        try:
            for f in os.listdir("/usr/bin"):
                apps.append(f)
        except:
            pass
        return sorted(list(set(apps)))

    def filter_apps(self, text):
        self.results_list.clear()
        if not text:
            return
        
        count = 0
        for app in self.apps:
            if text.lower() in app.lower():
                self.results_list.addItem(app)
                count += 1
                if count > 10: break

    def launch_app(self, item):
        app_name = item.text()
        try:
            subprocess.Popen([app_name], start_new_session=True)
            self.close()
        except Exception as e:
            print(f"Error launching {app_name}: {e}")

    def keyPressEvent(self, event):
        if event.key() == Qt.Key.Key_Escape:
            self.close()
        elif event.key() == Qt.Key.Key_Return:
            if self.results_list.currentItem():
                self.launch_app(self.results_list.currentItem())
        else:
            super().keyPressEvent(event)
