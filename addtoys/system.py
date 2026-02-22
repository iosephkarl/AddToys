import platform
import json
from datetime import datetime

try:
    import psutil
except ImportError:
    psutil = None

class SystemInfo:
    @staticmethod
    def get_info():
        info = {
            "os": f"{platform.system()} {platform.release()}",
            "kernel": platform.version(),
            "cpu": "N/A",
            "memory": "N/A",
            "uptime": "N/A"
        }
        if psutil:
            info["cpu"] = f"{psutil.cpu_percent()}%"
            info["memory"] = f"{psutil.virtual_memory().percent}%"
            boot_time = datetime.fromtimestamp(psutil.boot_time())
            uptime = datetime.now() - boot_time
            info["uptime"] = str(uptime).split('.')[0]
        return info
