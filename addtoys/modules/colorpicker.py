from PyQt6.QtWidgets import QWidget, QApplication, QLabel, QVBoxLayout
from PyQt6.QtCore import Qt, QPoint, QTimer
from PyQt6.QtGui import QColor, QScreen, QCursor

class ColorPicker(QWidget):
    def __init__(self):
        super().__init__()
        self.setWindowFlags(Qt.WindowType.FramelessWindowHint | Qt.WindowType.WindowStaysOnTopHint | Qt.WindowType.Tool)
        self.setAttribute(Qt.WidgetAttribute.WA_TranslucentBackground)
        self.setMouseTracking(True)
        self.setFixedSize(200, 100)
        
        layout = QVBoxLayout(self)
        self.label = QLabel("Color: #000000")
        self.label.setStyleSheet("background-color: white; color: black; padding: 10px; border: 2px solid black; font-weight: bold;")
        layout.addWidget(self.label)
        
        self.timer = QTimer(self)
        self.timer.timeout.connect(self.update_color)
        self.timer.start(50) # Update every 50ms

    def update_color(self):
        pos = QCursor.pos()
        screen = QApplication.primaryScreen()
        if screen:
            pixmap = screen.grabWindow(0, pos.x(), pos.y(), 1, 1)
            image = pixmap.toImage()
            color = QColor(image.pixel(0, 0))
            hex_color = color.name().upper()
            self.label.setText(f"Color: {hex_color}")
            self.label.setStyleSheet(f"background-color: {hex_color}; color: {'white' if color.lightness() < 128 else 'black'}; padding: 10px; border: 2px solid black; font-weight: bold;")
            
            # Move widget near cursor
            self.move(pos.x() + 20, pos.y() + 20)

    def mousePressEvent(self, event):
        if event.button() == Qt.MouseButton.LeftButton:
            # Copy to clipboard and close
            QApplication.clipboard().setText(self.label.text().split(": ")[1])
            self.close()
        elif event.button() == Qt.MouseButton.RightButton:
            self.close()

    def keyPressEvent(self, event):
        if event.key() == Qt.Key.Key_Escape:
            self.close()
