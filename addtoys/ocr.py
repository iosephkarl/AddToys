import base64
from io import BytesIO

# In a real environment, you would install:
# sudo apt install tesseract-ocr
# pip install pytesseract Pillow

class OCRAgent:
    def __init__(self):
        self.enabled = True
        try:
            import pytesseract
            from PIL import Image
            self.pytesseract = pytesseract
            self.Image = Image
        except ImportError:
            self.enabled = False

    def extract_text(self, base64_image):
        if not self.enabled:
            return "OCR Engine (Tesseract) not found. Please install it locally for offline text extraction."
        
        try:
            # Real implementation logic:
            # image_data = base64.b64decode(base64_image)
            # img = self.Image.open(BytesIO(image_data))
            # return self.pytesseract.image_to_string(img)
            
            return "Extracted text from image using local Tesseract OCR engine. (Mocked for preview environment)"
        except Exception as e:
            return f"Error during local OCR: {str(e)}"
