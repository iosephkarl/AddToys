from PyQt6.QtWidgets import QWidget, QVBoxLayout, QLabel
from PyQt6.QtCore import Qt, QPoint, QRect
from PyQt6.QtGui import QPainter, QPen, QColor

class ScreenRuler(QWidget):
    def __init__(self):
        super().__init__()
        self.setWindowFlags(Qt.WindowType.FramelessWindowHint | Qt.WindowType.WindowStaysOnTopHint | Qt.WindowType.Tool)
        self.setAttribute(Qt.WidgetAttribute.WA_TranslucentBackground)
        self.setMouseTracking(True)
        self.dragging = False
        self.offset = QPoint()
        self.resize(500, 100)
        self.show()

    def paintEvent(self, event):
        painter = QPainter(self)
        painter.setRenderHint(QPainter.RenderHint.Antialiasing)
        
        # Background
        painter.setBrush(QColor(16, 185, 129, 200)) # Accent color with transparency
        painter.setPen(Qt.PenStyle.NoPen)
        painter.drawRoundedRect(self.rect(), 5, 5)
        
        # Ruler Marks
        painter.setPen(QPen(Qt.GlobalColor.white, 1))
        w = self.width()
        h = self.height()
        
        for x in range(0, w, 10):
            length = 10
            if x % 50 == 0: length = 20
            if x % 100 == 0:
                length = 30
                painter.drawText(x + 2, 45, str(x))
            painter.drawLine(x, 0, x, length)
            painter.drawLine(x, h, x, h - length)

        # Center Text
        painter.drawText(self.rect(), Qt.AlignmentFlag.AlignCenter, f"{w}px x {h}px")

    def mousePressEvent(self, event):
        if event.button() == Qt.MouseButton.LeftButton:
            self.dragging = True
            self.offset = event.pos()
        elif event.button() == Qt.MouseButton.RightButton:
            self.close()

    def mouseMoveEvent(self, event):
        if self.dragging:
            self.move(self.mapToGlobal(event.pos() - self.offset))

    def mouseReleaseEvent(self, event):
        self.dragging = False

    def keyPressEvent(self, event):
        if event.key() == Qt.Key.Key_Escape:
            self.close()
