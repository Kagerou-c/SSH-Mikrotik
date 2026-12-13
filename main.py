import subprocess
from fastapi import FastAPI, Request
from fastapi.responses import HTMLResponse

app = FastAPI()

PROJECT_DIR = "/home/kriegfuhrer/Server/server-mikrotik-ssh"  

def run_codex(prompt: str) -> str:
    try:
        result = subprocess.run(
            ["codex", "exec", "--sandbox", "workspace-write", prompt],
            cwd=PROJECT_DIR,
            capture_output=True,
            text=True,
            check=True
        )
        return result.stdout.strip() or "Selesai dieksekusi oleh Codex."
    except subprocess.CalledProcessError as e:
        return f"Error Codex:\n{e.stderr.strip()}"
    except FileNotFoundError:
        return "CLI 'codex' tidak ditemukan. Pastikan sudah terinstal."

HTML_PAGE = """
<!DOCTYPE html>
<html>
<head>
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Remote Codex CLI</title>
    <style>
        body { font-family: sans-serif; max-width: 600px; margin: 20px auto; padding: 0 15px; background: #121212; color: #eee; }
        #chat { height: 65vh; overflow-y: auto; border: 1px solid #333; padding: 10px; border-radius: 8px; margin-bottom: 10px; white-space: pre-wrap; font-size: 14px; }
        .user { color: #4da6ff; margin-bottom: 10px; }
        .bot { color: #a6e22e; margin-bottom: 15px; }
        form { display: flex; gap: 8px; }
        input { flex: 1; padding: 12px; border-radius: 6px; border: 1px solid #444; background: #222; color: #fff; }
        button { padding: 12px 18px; border-radius: 6px; border: none; background: #28a745; color: white; font-weight: bold; }
    </style>
</head>
<body>
    <h3>Remote Codex CLI</h3>
    <div id="chat"></div>
    <form id="form">
        <input id="prompt" placeholder="Perintah untuk Codex..." required autocomplete="off" />
        <button type="submit">Kirim</button>
    </form>
    <script>
        const form = document.getElementById('form');
        const chat = document.getElementById('chat');
        form.onsubmit = async (e) => {
            e.preventDefault();
            const input = document.getElementById('prompt');
            const text = input.value;
            chat.innerHTML += `<div class="user"><b>Anda:</b> ${text}</div>`;
            input.value = '';
            chat.innerHTML += `<div id="loading" class="bot"><i>Codex sedang bekerja...</i></div>`;
            chat.scrollTop = chat.scrollHeight;

            const res = await fetch('/ask', {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify({prompt: text})
            });
            const data = await res.json();
            document.getElementById('loading').remove();
            chat.innerHTML += `<div class="bot"><b>Codex:</b>\n${data.reply}</div>`;
            chat.scrollTop = chat.scrollHeight;
        };
    </script>
</body>
</html>
"""

@app.get("/", response_class=HTMLResponse)
async def home():
    return HTML_PAGE

@app.post("/ask")
async def ask(request: Request):
    data = await request.json()
    output = run_codex(data.get("prompt", ""))
    return {"reply": output}

