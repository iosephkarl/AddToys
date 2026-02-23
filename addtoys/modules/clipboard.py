import sqlite3
import os
import time
import threading
from PyQt6.QtWidgets import QApplication

class ClipboardManager:
    def __init__(self):
        self.db_path = os.path.expanduser("~/.config/addtoys/clipboard.db")
        os.makedirs(os.path.dirname(self.db_path), exist_ok=True)
        self.init_db()
        self.last_text = ""
        self.running = False

    def init_db(self):
        conn = sqlite3.connect(self.db_path)
        cursor = conn.cursor()
        cursor.execute("""
            CREATE TABLE IF NOT EXISTS history (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                content TEXT UNIQUE,
                timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
            )
        """)
        conn.commit()
        conn.close()

    def start_listening(self):
        self.running = True
        self.thread = threading.Thread(target=self._listen_loop, daemon=True)
        self.thread.start()

    def _listen_loop(self):
        while self.running:
            try:
                # We need a QClipboard instance, but it must be accessed from the main thread
                # or we can use a small trick if we are in a PyQt app.
                # For now, let's assume this is called within a PyQt context.
                clipboard = QApplication.clipboard()
                text = clipboard.text()
                
                if text and text != self.last_text:
                    self.save_to_db(text)
                    self.last_text = text
            except Exception as e:
                print(f"Clipboard error: {e}")
            
            time.sleep(1)

    def save_to_db(self, text):
        try:
            conn = sqlite3.connect(self.db_path)
            cursor = conn.cursor()
            cursor.execute("INSERT OR REPLACE INTO history (content) VALUES (?)", (text,))
            conn.commit()
            conn.close()
        except Exception as e:
            print(f"DB error: {e}")

    def get_history(self):
        conn = sqlite3.connect(self.db_path)
        cursor = conn.cursor()
        cursor.execute("SELECT content FROM history ORDER BY timestamp DESC LIMIT 50")
        rows = cursor.fetchall()
        conn.close()
        return [r[0] for r in rows]
