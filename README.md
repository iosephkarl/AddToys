# AddToys - Linux Productivity Suite

AddToys is a native Python/Qt application for Linux that provides a suite of productivity tools inspired by Microsoft PowerToys.

## Features

- **AddRun**: Quick launcher (Alt+Space style).
- **PowerRename**: Bulk file renaming with regex support.
- **Color Picker**: System-wide color selection.
- **Clipboard History**: Track and manage your clipboard.
- **System Dashboard**: Monitor CPU, RAM, and Uptime.

## Installation on Linux Mint / Ubuntu

### 1. Using the Setup Script (Recommended)

Run the following command in the project directory:

```bash
chmod +x setup.sh
./setup.sh
```

This will install all necessary system dependencies (`python3-pyqt6`, `psutil`, etc.), copy the files to `/opt/addtoys`, and create a desktop entry.

### 2. Manual Installation

Install dependencies:
```bash
sudo apt update
sudo apt install python3-pyqt6 python3-pyqt6.qtwebengine python3-psutil python3-pil python3-pyperclip python3-pynput python3-pytesseract tesseract-ocr wmctrl
```

Run the app:
```bash
python3 main.py
```

## Configuration

Settings and history are stored in `~/.config/addtoys/`. You can open this folder directly from the AddToys Settings page.

## Packaging as .deb

To build a `.deb` package, you can use `dpkg-buildpackage`:

```bash
sudo apt install devscripts debhelper
dpkg-buildpackage -us -uc -b
```
