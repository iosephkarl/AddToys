import sys
import threading
from PyQt6.QtWidgets import QApplication, QMainWindow, QVBoxLayout, QWidget
from PyQt6.QtWebEngineWidgets import QWebEngineView
from PyQt6.QtCore import QUrl
from main import AddToysHandler, PORT
import socketserver

# Este arquivo é o "Wrapper" Desktop para o AddToys.
# Ele inicia o servidor Python em segundo plano e abre uma janela nativa do Qt
# carregando a interface. Isso é o que será empacotado no Flatpak.

def run_server():
    socketserver.TCPServer.allow_reuse_address = True
    with socketserver.TCPServer(("127.0.0.1", PORT), AddToysHandler) as httpd:
        httpd.serve_forever()

class AddToysDesktop(QMainWindow):
    def __init__(self):
        super().__init__()
        self.setWindowTitle("AddToys - Linux Productivity Suite")
        self.resize(1200, 800)

        # Central Widget
        layout = QVBoxLayout()
        container = QWidget()
        container.setLayout(layout)
        self.setCentralWidget(container)

        # Web View
        self.web_view = QWebEngineView()
        self.web_view.setUrl(QUrl(f"http://127.0.0.1:{PORT}"))
        layout.addWidget(self.web_view)
        layout.setContentsMargins(0, 0, 0, 0)

if __name__ == "__main__":
    # Inicia o servidor em uma thread separada
    server_thread = threading.Thread(target=run_server, daemon=True)
    server_thread.start()

    # Inicia a aplicação Qt
    app = QApplication(sys.argv)
    window = AddToysDesktop()
    window.show()
    sys.exit(app.exec())
