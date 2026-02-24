import os
import json

class ClipboardManager:
    def __init__(self):
        self.config_dir = os.path.expanduser("~/.config/addtoys")
        self.history_file = os.path.join(self.config_dir, "clipboard_history.json")
        if not os.path.exists(self.config_dir):
            os.makedirs(self.config_dir)

    def add_to_history(self, text):
        if not text: return
        history = self.get_history()
        if text in history:
            history.remove(text)
        history.insert(0, text)
        history = history[:50] # Keep last 50
        try:
            with open(self.history_file, "w") as f:
                json.dump(history, f)
        except Exception as e:
            print(f"Error saving history: {e}")

    def get_history(self):
        if os.path.exists(self.history_file):
            try:
                with open(self.history_file, "r") as f:
                    return json.load(f)
            except:
                return []
        return []
