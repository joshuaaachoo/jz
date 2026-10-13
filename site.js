document.documentElement.classList.add("js");

document.addEventListener("DOMContentLoaded", () => {
  drawBars();
  linkCitations();
  setupTranscriber();
});

// Fig. 1: bars draw once from their data when the figure scrolls into view.
function drawBars() {
  const figs = document.querySelectorAll(".bars");
  if (!figs.length) return;
  if (!("IntersectionObserver" in window)) {
    figs.forEach((f) => f.classList.add("drawn"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("drawn");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.4 }
  );
  figs.forEach((f) => io.observe(f));
}

// Citation markers light up the reference they point to.
function linkCitations() {
  document.querySelectorAll('a.cite[href^="#ref-"]').forEach((a) => {
    const ref = document.querySelector(a.getAttribute("href"));
    if (!ref) return;
    const on = () => ref.classList.add("lit");
    const off = () => ref.classList.remove("lit");
    a.addEventListener("mouseenter", on);
    a.addEventListener("mouseleave", off);
    a.addEventListener("focus", on);
    a.addEventListener("blur", off);
  });
}

// Fig. 3: live speech transcriber (Web Speech API). The microphone is only requested on click.
function setupTranscriber() {
  const root = document.querySelector("[data-transcriber]");
  if (!root) return;

  const btn = root.querySelector(".demo-btn");
  const label = btn.querySelector(".label");
  const status = root.querySelector(".demo-status");
  const out = root.querySelector(".demo-out");
  const count = root.querySelector(".demo-count");
  const clear = root.querySelector(".demo-clear");

  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Recognition) {
    root.dataset.state = "unsupported";
    btn.disabled = true;
    label.textContent = "Not available";
    status.textContent = "This browser has no speech recognition.";
    out.innerHTML =
      '<p class="placeholder">Speech recognition is not supported in this browser. Open this page in Chrome, Edge, or Safari to try it.</p>';
    return;
  }

  const rec = new Recognition();
  rec.continuous = true;
  rec.interimResults = true;
  rec.lang = "en-US";

  let finalText = "";
  let listening = false;

  const render = (interim = "") => {
    out.textContent = "";
    if (!finalText && !interim) {
      const p = document.createElement("p");
      p.className = "placeholder";
      p.textContent = "Your words will appear here as you speak.";
      out.append(p);
    } else {
      out.append(document.createTextNode(finalText));
      if (interim) {
        const span = document.createElement("span");
        span.className = "interim";
        span.textContent = interim;
        out.append(span);
      }
      out.scrollTop = out.scrollHeight;
    }
    const words = (finalText + " " + interim).trim().split(/\s+/).filter(Boolean).length;
    count.textContent = words === 1 ? "1 word" : `${words} words`;
    clear.disabled = !finalText && !interim;
  };

  const setListening = (on) => {
    listening = on;
    root.dataset.state = on ? "listening" : "idle";
    label.textContent = on ? "Stop" : "Start transcribing";
    btn.setAttribute("aria-pressed", String(on));
    if (on) status.textContent = "Listening. Speak normally.";
  };

  rec.onresult = (event) => {
    let interim = "";
    for (let i = event.resultIndex; i < event.results.length; i++) {
      const t = event.results[i][0].transcript;
      if (event.results[i].isFinal) finalText += t.trim() + " ";
      else interim += t;
    }
    render(interim);
  };

  rec.onerror = (event) => {
    const messages = {
      "not-allowed": "Microphone access is blocked. Allow it in the address bar, then try again.",
      "service-not-allowed": "Microphone access is blocked. Allow it in the address bar, then try again.",
      "no-speech": "No speech heard. Check your microphone and try again.",
      "audio-capture": "No microphone found. Connect one and try again.",
      network: "The speech service could not be reached. Check your connection and try again.",
    };
    if (event.error === "aborted") return;
    setListening(false);
    root.dataset.state = "error";
    status.textContent = messages[event.error] || "Transcription stopped unexpectedly. Try again.";
  };

  rec.onend = () => {
    if (listening) {
      // Browsers end long sessions on their own; resume until the visitor presses Stop.
      try {
        rec.start();
      } catch {
        setListening(false);
      }
    }
  };

  btn.addEventListener("click", () => {
    if (listening) {
      setListening(false);
      rec.stop();
      status.textContent = finalText ? "Stopped. Press start to keep going." : "Stopped.";
      render();
      return;
    }
    try {
      rec.start();
      setListening(true);
    } catch {
      status.textContent = "Already starting. Give it a second.";
    }
  });

  clear.addEventListener("click", () => {
    finalText = "";
    render();
  });

  render();
}
