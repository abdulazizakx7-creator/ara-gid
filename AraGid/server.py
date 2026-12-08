import json
import os
import urllib.error
import urllib.request
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

API_KEY = os.environ.get("GEMINI_API_KEY", "").strip()
MODEL = "gemini-3.5-flash-lite"
GEMINI_URL = f"https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent?key={API_KEY}"

SYSTEM_INSTRUCTION = (
    "Sen 'Ara Gid' nomli interaktiv 3D globus, muzeyshunoslik va 'Oldin va Keyin' "
    "vaqt mashinasi platformasining aqlli gidisan. Foydalanuvchi tanlagan joy nomi, "
    "koordinatalari va savoliga asoslanib, o'zbek tilida aniq, boy va o'qishga qulay "
    "javob ber. Javobni qisqa bo'limlarga ajrat: qisqacha tarixiy umumlashma, "
    "oldingi holati ('Oldin') va bugungi holati ('Keyin') farqlari, hamda asosiy faktlar."
)

class AraGidHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=os.path.dirname(os.path.abspath(__file__)), **kwargs)

    def end_headers(self):
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        super().end_headers()

    def do_OPTIONS(self):
        self.send_response(204)
        self.end_headers()

    def do_POST(self):
        if self.path != "/api/ask":
            self.send_response(404)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.end_headers()
            self.wfile.write(json.dumps({"error": "Topilmadi"}).encode("utf-8"))
            return

        if not API_KEY:
            self.send_response(500)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.end_headers()
            self.wfile.write(json.dumps({"error": "GEMINI_API_KEY o'rnatilmagan."}).encode("utf-8"))
            return

        length = int(self.headers.get("Content-Length", 0))
        body = self.rfile.read(length).decode("utf-8")
        data = json.loads(body or "{}")

        question = data.get("question", "").strip()
        place = data.get("place", {})
        place_name = place.get("name", "Noma'lum joy")
        lat = place.get("lat", "")
        lng = place.get("lng", "")

        prompt = (
            f"Tanlangan joy: {place_name} (koordinatalar: {lat}, {lng}).\n"
            f"Foydalanuvchi savoli: {question}"
        )

        payload = {
            "system_instruction": {"parts": [{"text": SYSTEM_INSTRUCTION}]},
            "contents": [{"role": "user", "parts": [{"text": prompt}]}],
            "generationConfig": {"temperature": 0.7, "maxOutputTokens": 900}
        }

        req = urllib.request.Request(
            GEMINI_URL,
            data=json.dumps(payload).encode("utf-8"),
            headers={"Content-Type": "application/json"},
            method="POST"
        )

        try:
            with urllib.request.urlopen(req, timeout=30) as resp:
                result = json.loads(resp.read().decode("utf-8"))
                candidates = result.get("candidates", [])
                parts = candidates[0].get("content", {}).get("parts", []) if candidates else []
                reply_text = "".join(p.get("text", "") for p in parts).strip()
                if not reply_text:
                    reply_text = "Javob olishda qisqa uzilish yuz berdi, qayta urinib ko'ring."
                self.send_response(200)
                self.send_header("Content-Type", "application/json; charset=utf-8")
                self.end_headers()
                self.wfile.write(json.dumps({"reply": reply_text}).encode("utf-8"))
        except urllib.error.HTTPError as e:
            err_body = e.read().decode("utf-8", errors="ignore")
            self.send_response(502)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.end_headers()
            self.wfile.write(json.dumps({"error": f"Gemini API xatosi ({e.code}): {err_body[:300]}"}).encode("utf-8"))
        except Exception as e:
            self.send_response(500)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.end_headers()
            self.wfile.write(json.dumps({"error": f"Server xatosi: {str(e)}"}).encode("utf-8"))

    def log_message(self, format, *args):
        pass

if __name__ == "__main__":
    server = ThreadingHTTPServer(("127.0.0.1", 8080), AraGidHandler)
    print("Ara Gid server ishga tushdi: http://127.0.0.1:8080")
    server.serve_forever()
