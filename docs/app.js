const KNOWLEDGE_BASE = [
  {
    id: "planets-1",
    topic: "planets",
    agency: "General",
    source: "planets.md",
    heading: "Класифікація планет Сонячної системи",
    text: "Планети поділяють на земної групи (Меркурій, Венера, Земля, Марс), газові гіганти (Юпітер, Сатурн) та крижані гіганти (Уран, Нептун)."
  },
  {
    id: "planets-2",
    topic: "planets",
    agency: "General",
    source: "planets.md",
    heading: "Огляд ключових планет",
    text: "Марс має радіус близько 3 390 км і тонку атмосферу з CO2. Юпітер — найбільша планета системи з галілеєвими супутниками Іо, Європа, Ганімед і Каллісто."
  },
  {
    id: "stars-1",
    topic: "stars",
    agency: "General",
    source: "stars.md",
    heading: "Спектральна класифікація",
    text: "Зорі класу G (як Сонце) мають температуру фотосфери ~5 200–6 000 K, тоді як червоні карлики класу M (< 3 700 K) є найчисленнішим класом у Галактиці."
  },
  {
    id: "nasa-1",
    topic: "NASA",
    agency: "NASA",
    source: "nasa_missions.md",
    heading: "Космічні телескопи",
    text: "James Webb Space Telescope (JWST) — інфрачервона обсерваторія NASA у точці Лагранжа L2 для дослідження перших галактик, екзопланет і зореутворення."
  },
  {
    id: "esa-1",
    topic: "ESA",
    agency: "ESA",
    source: "esa_missions.md",
    heading: "Планетарні місії",
    text: "Juice (Jupiter Icy Moons Explorer) — місія ESA для дослідження Юпітера та його крижаних супутників: Ганімеда, Європи й Каллісто."
  }
];

let activeTopic = "all";

const messagesEl = document.getElementById("messages");
const formEl = document.getElementById("chatForm");
const inputEl = document.getElementById("questionInput");
const apiUrlEl = document.getElementById("apiUrl");

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function appendMessage(role, text, sources = []) {
  const div = document.createElement("div");
  div.className = "msg " + role;

  let html = "<div>" + escapeHtml(text).replaceAll("\n", "<br>") + "</div>";
  if (sources.length > 0) {
    const items = sources
      .map((s) => "[" + s.source + " · " + s.heading + "]")
      .join(" ");
    html += '<div class="sources">Джерела: ' + escapeHtml(items) + "</div>";
  }

  div.innerHTML = html;
  messagesEl.appendChild(div);
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

function retrieveLocal(query, topic) {
  const terms = query
    .toLowerCase()
    .split(/[^a-zа-яіїєґ0-9]+/i)
    .filter((t) => t.length > 2);

  const pool = KNOWLEDGE_BASE.filter((item) => {
    if (topic === "all") return true;
    return item.topic === topic || item.agency === topic;
  });

  const scored = pool
    .map((item) => {
      const hay = (item.heading + " " + item.text + " " + item.source).toLowerCase();
      let score = 0;
      for (const term of terms) {
        if (hay.includes(term)) score += 1;
      }
      return { item, score };
    })
    .sort((a, b) => b.score - a.score);

  const top = scored.filter((x) => x.score > 0).slice(0, 3);
  return top.length > 0 ? top.map((x) => x.item) : pool.slice(0, 2);
}

async function askBot(question) {
  appendMessage("user", question);
  const endpoint = apiUrlEl.value.trim();

  if (endpoint) {
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question, topic: activeTopic })
      });
      if (!res.ok) throw new Error("HTTP " + res.status);
      const data = await res.json();
      appendMessage("bot", data.answer || "Отримано порожню відповідь.", data.sources || []);
      return;
    } catch (err) {
      appendMessage(
        "bot",
        "Не вдалося звернутися до зовнішнього API (" + err.message + "). Перемикаюсь на локальну базу знань."
      );
    }
  }

  const hits = retrieveLocal(question, activeTopic);
  const answer = hits.map((h) => h.text).join("\n\n");
  appendMessage("bot", answer, hits);
}

document.getElementById("topicFilters").addEventListener("click", (e) => {
  const btn = e.target.closest(".chip");
  if (!btn) return;
  document.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
  btn.classList.add("active");
  activeTopic = btn.dataset.topic;
});

document.getElementById("quickPrompts").addEventListener("click", (e) => {
  const btn = e.target.closest(".quick-btn");
  if (!btn) return;
  askBot(btn.dataset.q);
});

formEl.addEventListener("submit", (e) => {
  e.preventDefault();
  const q = inputEl.value.trim();
  if (!q) return;
  inputEl.value = "";
  askBot(q);
});

appendMessage(
  "bot",
  "Привіт! Я Астрономічний гід. Обери тему або постав запитання про планети, зорі чи місії NASA та ESA."
);
