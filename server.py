import os
from fastapi import FastAPI, Request, HTTPException
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse, JSONResponse
from pydantic import BaseModel
from addtoys.database import Database
from addtoys.ocr import OCRAgent

app = FastAPI()
db = Database()
ocr = OCRAgent()

class SettingUpdate(BaseModel):
    key: str
    value: str

class ModuleToggle(BaseModel):
    id: str
    enabled: bool

class OCRExtract(BaseModel):
    image: str

@app.get("/api/settings")
async def get_settings():
    return db.get_settings()

@app.post("/api/settings")
async def update_setting(update: SettingUpdate):
    db.update_setting(update.key, update.value)
    return {"success": True}

@app.get("/api/modules")
async def get_modules():
    return db.get_modules()

@app.post("/api/modules/toggle")
async def toggle_module(toggle: ModuleToggle):
    db.toggle_module(toggle.id, toggle.enabled)
    return {"success": True}

@app.get("/api/system/info")
async def get_system_info():
    return {
        "os": "Linux Mint 21.3 Virginia",
        "kernel": "6.5.0-27-generic",
        "desktop": "Cinnamon 6.0.4",
        "cpu": "Intel Core i7-12700H",
        "memory": "32GB DDR5",
        "uptime": "4 days, 12 hours"
    }

@app.post("/api/ocr/extract")
async def extract_text(data: OCRExtract):
    text = ocr.extract_text(data.image)
    return {"text": text}

# Serve Static Files
if os.path.exists("dist"):
    app.mount("/", StaticFiles(directory="dist", html=True), name="static")

@app.exception_handler(404)
async def not_found_handler(request: Request, exc: HTTPException):
    if os.path.exists("dist/index.html"):
        return FileResponse("dist/index.html")
    return JSONResponse({"detail": "Not Found"}, status_code=404)

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=3000)
