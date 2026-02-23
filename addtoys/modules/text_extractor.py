import sys
import pytesseract
from PIL import Image
from PyQt6.QtWidgets import QWidget, QRubberBand, QMessageBox, QApplication
from PyQt6.QtCore import Qt, QRect, QSize, QPoint
from PyQt6.QtGui import QScreen, QGuiApplication

class TextExtractor(QWidget):
    def __init__(self):
        super().__init__()
        self.setWindowFlags(Qt.WindowType.FramelessWindowHint | Qt.WindowType.WindowStaysOnTopHint | Qt.WindowType.Tool)
        self.setWindowState(Qt.WindowState.WindowFullScreen)
        self.setWindowOpacity(0.3)
        self.setCursor(Qt.CursorShape.CrossCursor)
        
        self.rubber_band = QRubberBand(QRubberBand.Shape.Rectangle, self)
        self.origin = QPoint()
        self.show()

    def mousePressEvent(self, event):
        self.origin = event.pos()
        self.rubber_band.setGeometry(QRect(self.origin, QSize()))
        self.rubber_band.show()

    def mouseMoveEvent(self, event):
        self.rubber_band.setGeometry(QRect(self.origin, event.pos()).normalized())

    def mouseReleaseEvent(self, event):
        self.rubber_band.hide()
        rect = self.rubber_band.geometry()
        self.extract_text(rect)
        self.close()

    def extract_text(self, rect):
        screen = QGuiApplication.primaryScreen()
        screenshot = screen.grabWindow(0, rect.x(), rect.y(), rect.width(), rect.height())
        
        # Convert to PIL Image
        buffer = screenshot.toImage().bits().asstring(rect.width() * rect.height() * 4)
        img = Image.frombuffer("RGBA", (rect.width(), rect.height()), buffer, "raw", "BGRA", 0, 1)
        
        try:
            text = pytesseract.image_to_string(img)
            if text.strip():
                QApplication.clipboard().setText(text)
                # We can't easily show a notification here without a parent, so we use print or a simple dialog
                print(f"Extracted: {text}")
            else:
                print("No text found.")
        except Exception as e:
            print(f"OCR Error: {e}")

    def keyPressEvent(self, event):
        if event.key() == Qt.Key.Key_Escape:
            self.close()
