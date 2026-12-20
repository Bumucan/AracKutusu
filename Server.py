from http.server import HTTPServer, SimpleHTTPRequestHandler

class COOPCOEPHandler(SimpleHTTPRequestHandler):
    def end_headers(self):
        # SharedArrayBuffer ve FFmpeg.wasm için zorunlu güvenlik başlıkları
        self.send_header("Cross-Origin-Opener-Policy", "same-origin")
        self.send_header("Cross-Origin-Embedder-Policy", "require-corp")
        self.send_header("Cross-Origin-Resource-Policy", "cross-origin")
        super().end_headers()

if __name__ == "__main__":
    port = 8000
    print(f"Sunucu çalışıyor: http://localhost:{port}")
    HTTPServer(("0.0.0.0", port), COOPCOEPHandler).serve_forever()