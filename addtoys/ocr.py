import base64
from io import BytesIO

class OCRAgent:
    def __init__(self):
        self.enabled = False
        try:
            import pytesseract
            from PIL import Image
            self.pytesseract = pytesseract
            self.Image = Image
            self.enabled = True
        except ImportError:
            pass

    def extract_text(self, base64_image):
        if not self.enabled:
            return "OCR Engine (Tesseract) not found. Please install 'pytesseract' and 'Pillow' locally for offline text extraction."
        
        try:
            image_data = base64.b64decode(base64_image)
            img = self.Image.open(BytesIO(image_data))
            return self.pytesseract.image_to_string(img)
        except Exception as e:
            return f"Error during local OCR: {str(e)}"
