import time
import threading
import pyperclip
from PyQt6.QtCore import QObject, pyqtSignal

class ClipboardMonitor(QObject):
    clipboard_changed = pyqtSignal(str)

    def __init__(self):
        super().__init__()
        self._stop_event = threading.Event()
        self.last_content = ""

    def start(self):
        self.thread = threading.Thread(target=self._run, daemon=True)
        self.thread.start()

    def _run(self):
        while not self._stop_event.is_set():
            try:
                content = pyperclip.paste()
                if content and content != self.last_content:
                    self.last_content = content
                    self.clipboard_changed.emit(content)
            except:
                pass
            time.sleep(1.0)

    def stop(self):
        self._stop_event.set()
