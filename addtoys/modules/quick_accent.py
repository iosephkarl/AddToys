from PyQt6.QtWidgets import QWidget, QHBoxLayout, QPushButton, QApplication
from PyQt6.QtCore import Qt, QPoint

class QuickAccent(QWidget):
    def __init__(self, char='a'):
        super().__init__()
        self.setWindowFlags(Qt.WindowType.FramelessWindowHint | Qt.WindowType.WindowStaysOnTopHint | Qt.WindowType.Tool)
        self.setAttribute(Qt.WidgetAttribute.WA_TranslucentBackground)
        
        layout = QHBoxLayout(self)
        self.accents = {
            'a': ['á', 'à', 'â', 'ã', 'ä'],
            'e': ['é', 'è', 'ê', 'ë'],
            'i': ['í', 'ì', 'î', 'ï'],
            'o': ['ó', 'ò', 'ô', 'õ', 'ö'],
            'u': ['ú', 'ù', 'û', 'ü'],
            'c': ['ç']
        }
        
        chars = self.accents.get(char.lower(), [char])
        for c in chars:
            btn = QPushButton(c)
            btn.setFixedSize(40, 40)
            btn.setStyleSheet("background-color: #1e293b; color: white; border: 1px solid #10b981; border-radius: 5px; font-size: 18px;")
            btn.clicked.connect(lambda checked, val=c: self.select_char(val))
            layout.addWidget(btn)
            
        self.show()
        # Move to center of screen
        screen = QApplication.primaryScreen().geometry()
        self.move(screen.center() - self.rect().center())

    def select_char(self, char):
        QApplication.clipboard().setText(char)
        self.close()

    def keyPressEvent(self, event):
        if event.key() == Qt.Key.Key_Escape:
            self.close()
