#!/bin/bash

# AddToys Installation Script for Linux Mint / Ubuntu
echo "🚀 Starting AddToys Installation..."

# 1. Install System Dependencies
echo "📦 Installing system dependencies..."
sudo apt update
sudo apt install -y python3-pyqt6 python3-pyqt6.qtwebengine python3-psutil python3-pil python3-pyperclip python3-pynput python3-pytesseract tesseract-ocr wmctrl

# 2. Create Application Directory
echo "📂 Creating application directory..."
sudo mkdir -p /opt/addtoys
sudo cp -r . /opt/addtoys/

# 3. Create Executable Link
echo "🔗 Creating executable link..."
sudo ln -sf /opt/addtoys/main.py /usr/local/bin/addtoys
sudo chmod +x /opt/addtoys/main.py

# 4. Install Desktop Entry
echo "🖥️ Installing desktop entry..."
DESKTOP_FILE="org.addtoys.AddToys.desktop"
if [ -f "$DESKTOP_FILE" ]; then
    sudo cp "$DESKTOP_FILE" /usr/share/applications/
    # Update the Exec path in the desktop file if necessary
    sudo sed -i 's|Exec=addtoys|Exec=/usr/local/bin/addtoys|g' /usr/share/applications/"$DESKTOP_FILE"
fi

# 5. Install Icon
echo "🎨 Installing icon..."
# We use a system icon as fallback, but if we have a logo, we install it.
# For now, we'll ensure the desktop file points to a valid system icon or our custom one.
sudo update-desktop-database /usr/share/applications/

echo "✅ Installation Complete!"
echo "You can now find AddToys in your application menu or run 'addtoys' from the terminal."
