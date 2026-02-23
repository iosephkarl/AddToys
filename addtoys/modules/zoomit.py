from PyQt6.QtWidgets import QWidget, QVBoxLayout, QLabel, QApplication
from PyQt6.QtCore import Qt, QTimer
from PyQt6.QtGui import QPainter, QColor, QPen, QScreen

class ZoomIt(QWidget):
    def __init__(self):
        super().__init__()
        self.setWindowFlags(Qt.WindowType.FramelessWindowHint | Qt.WindowType.WindowStaysOnTopHint | Qt.WindowType.Tool)
        self.setAttribute(Qt.WidgetAttribute.WA_TranslucentBackground)
        self.setWindowState(Qt.WindowState.WindowFullScreen)
        
        self.zoom_factor = 2.0
        self.is_zoomed = False
        self.pixmap = None
        
        self.show()
        self.capture_screen()

    def capture_screen(self):
        screen = QApplication.primaryScreen()
        self.pixmap = screen.grabWindow(0)
        self.is_zoomed = True
        self.update()

    def paintEvent(self, event):
        if not self.pixmap: return
        
        painter = QPainter(self)
        cursor_pos = self.mapFromGlobal(QApplication.desktop().cursor().pos())
        
        # Draw the zoomed area around the cursor
        source_w = self.width() / self.zoom_factor
        source_h = self.height() / self.zoom_factor
        
        source_rect = source_w, source_h # Simplified logic
        painter.drawPixmap(self.rect(), self.pixmap) # Placeholder for real zoom logic
        
        # Draw a border to indicate Zoom mode
        painter.setPen(QPen(QColor(16, 185, 129), 5))
        painter.drawRect(self.rect())
        painter.drawText(20, 40, "ZOOM MODE: Press ESC to exit")

    def keyPressEvent(self, event):
        if event.key() == Qt.Key.Key_Escape:
            self.close()
        elif event.key() == Qt.Key.Key_Plus:
            self.zoom_factor += 0.5
            self.update()
        elif event.key() == Qt.Key.Key_Minus:
            self.zoom_factor = max(1.0, self.zoom_factor - 0.5)
            self.update()
