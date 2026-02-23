import os
import subprocess
from PyQt6.QtWidgets import QMessageBox

def toggle_always_on_top():
    """Toggles 'Always on Top' for the currently active window using wmctrl"""
    try:
        # Get active window ID
        result = subprocess.run(['xprop', '-root', '_NET_ACTIVE_WINDOW'], capture_output=True, text=True)
        window_id = result.stdout.split('#')[-1].strip()
        
        if window_id:
            # Toggle state using wmctrl
            subprocess.run(['wmctrl', '-i', '-r', window_id, '-b', 'toggle,above'])
            return True
    except Exception as e:
        print(f"AlwaysOnTop Error: {e}")
    return False
