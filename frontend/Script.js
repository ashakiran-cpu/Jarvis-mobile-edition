<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>J.A.R.V.I.S Brain Test</title>
  <style>
    body {
      background: #000;
      color: #0ff;
      font-family: monospace;
      padding: 20px;
      margin: 0;
    }
    h1 {
      text-align: center;
      letter-spacing: 4px;
    }
    #status {
      color: #f00;
      text-align: center;
      margin-bottom: 15px;
      font-weight: bold;
    }
    textarea {
      width: 100%;
      background: #001a1a;
      color: #0ff;
      border: 1px solid #0ff;
      padding: 10px;
      box-sizing: border-box;
      font-family: monospace;
      font-size: 16px;
    }
    button {
      width: 100%;
      padding: 14px;
      background: #0ff;
      color: #000;
      font-weight: bold;
      border: none;
      margin-top: 10px;
      font-size: 16px;
      cursor: pointer;
    }
    #reply {
      border: 1px solid #0ff;
      padding: 12px;
      margin-top: 15px;
      min-height: 100px;
      white-space: pre-wrap;
      color: #fff;
    }
  </style>
</head>
<body>
  <h1>J.A.R.V.I.S</h1>
  <div id="status">BRAIN: NOT CONNECTED</div>
  <textarea id="prompt" rows="4">Hello J.A.R.V.I.S</textarea>
  <button id="sendBtn" onclick="ask()">SEND REQUEST</button>
  <div id="reply">Waiting for response...</div>

  <script>
    // ⚠️ Paste your Gemini API key inside the quotes for local testing only
    const API_KEY = "paste";
    const MODEL = "gemini-3.5-flash";

    async function ask() {
      const replyEl = document.getElementById("reply");
      const statusEl = document.getElementById("status");
      const btnEl = document.getElementById("sendBtn");
      const promptText = document.getElementById("prompt").value.trim();

      if (!promptText) {
        replyEl.innerText = "Please enter a prompt first.";
        return;
      }

      if (!API_KEY || API_KEY === "PASTE_YOUR_API_KEY_HERE") {
        replyEl.innerText = "ERROR: Please add your Gemini API key in the script.";
        statusEl.innerText = "BRAIN: NOT CONNECTED";
        statusEl.style.color = "#f00";
        return;
      }

      btnEl.disabled = true;
      replyEl.innerText = "PROCESSING...";
      statusEl.innerText = "CONNECTING...";
      statusEl.style.color = "#ff0";

      try {
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${encodeURIComponent(API_KEY)}`;
        const res = await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: promptText }] }]
          })
        });

        const data = await res.json();

        if (res.ok && data.candidates?.[0]?.content?.parts?.[0]?.text) {
          replyEl.innerText = data.candidates[0].content.parts[0].text;
          statusEl.innerText = "✓ BRAIN ONLINE";
          statusEl.style.color = "#0f0";
        } else {
          const errMsg = data.error?.message || JSON.stringify(data);
          replyEl.innerText = "ERROR: " + errMsg;
          statusEl.innerText = "ERROR RESPONSE";
          statusEl.style.color = "#f00";
        }
      } catch (e) {
        replyEl.innerText = "NETWORK ERROR: " + e.message;
        statusEl.innerText = "CONNECTION FAILED";
        statusEl.style.color = "#f00";
      } finally {
        btnEl.disabled = false;
      }
    }
  </script>
</body>
</html>
