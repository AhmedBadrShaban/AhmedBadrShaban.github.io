/* Floating chat assistant for ahmedbadrshaban.github.io
   No dependencies, no build step. Reads its config from window.AHMED_CHAT_CONFIG. */
(function () {
  "use strict";
  if (window.__acwLoaded) return;
  window.__acwLoaded = true;

  // The widget speaks the language of the page it sits on.
  var isAr = /^ar/i.test(document.documentElement.lang || "");

  var SHARED = {
    endpoint: "", // set to your Worker URL, e.g. https://ahmed-portfolio-chat.xxx.workers.dev/chat
    whatsapp: "https://wa.me/201100486283",
    email: "ahmedbadrr417@gmail.com",
    maxHistory: 8,
  };

  var EN = {
    title: "Ask about Ahmed",
    subtitle: "Answers from his CV and this site",
    greeting:
      "Hi. I can answer questions about Ahmed's work, projects and stack. What would you like to know?",
    suggestions: [
      "What has he built?",
      "Which stack does he work in?",
      "Is he available for a project?",
    ],
    ask: "Ask about Ahmed",
    close: "Close chat",
    placeholder: "Ask a question",
    send: "Send",
    offline: "The chat is not connected yet. Reach Ahmed on WhatsApp or by email.",
    handoff: "Talk to Ahmed:",
    whatsappLabel: "WhatsApp Ahmed",
    emailLabel: "Email Ahmed",
  };

  var AR = {
    title: "اسأل عن أحمد",
    subtitle: "إجابات من سيرته ومن هذا الموقع",
    greeting: "أهلًا. أستطيع الإجابة عن عمل أحمد ومشاريعه وأدواته. تحب تسأل عن إيه؟",
    suggestions: [
      "إيه اللي بناه؟",
      "بيشتغل بأي أدوات؟",
      "متاح لمشروع؟",
    ],
    ask: "اسأل عن أحمد",
    close: "إغلاق المحادثة",
    placeholder: "اكتب سؤالك",
    send: "إرسال",
    offline: "المحادثة غير متصلة بعد. تقدر تكلم أحمد على واتساب أو بالبريد.",
    handoff: "تواصل مع أحمد:",
    whatsappLabel: "واتساب أحمد",
    emailLabel: "بريد أحمد",
  };

  var cfg = Object.assign({}, SHARED, isAr ? AR : EN, window.AHMED_CHAT_CONFIG || {});

  var history = [];
  var busy = false;
  var opened = false;

  var el = {};

  function svgChat() {
    return (
      '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 9.6 9.6 0 0 1-2.8-.4L3 21l1.5-4.2A8.2 8.2 0 0 1 3 11.5 8.4 8.4 0 0 1 12 3a8.4 8.4 0 0 1 9 8.5z"/>' +
      "</svg>"
    );
  }

  function svgClose() {
    return (
      '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">' +
      '<path d="M6 6l12 12M18 6L6 18"/></svg>'
    );
  }

  function svgSend() {
    return (
      '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M5 12h13M12 5l7 7-7 7"/></svg>'
    );
  }

  function build() {
    var root = document.createElement("div");
    root.className = "acw-root";
    root.innerHTML =
      '<button class="acw-launcher" type="button" aria-expanded="false" aria-controls="acw-panel" aria-label="' + esc(cfg.ask) + '">' +
      '<span class="acw-launcher-icon">' +
      svgChat() +
      "</span>" +
      '<span class="acw-dot" aria-hidden="true"></span>' +
      "</button>" +
      '<section class="acw-panel" id="acw-panel" role="dialog" aria-label="' +
      esc(cfg.title) +
      '" hidden>' +
      '<header class="acw-head">' +
      "<div>" +
      '<p class="acw-title">' +
      esc(cfg.title) +
      "</p>" +
      '<p class="acw-sub">' +
      esc(cfg.subtitle) +
      "</p>" +
      "</div>" +
      '<button class="acw-close" type="button" aria-label="' + esc(cfg.close) + '">' +
      svgClose() +
      "</button>" +
      "</header>" +
      '<div class="acw-log" role="log" aria-live="polite" aria-atomic="false"></div>' +
      '<div class="acw-chips"></div>' +
      '<form class="acw-composer">' +
      '<label class="acw-sr" for="acw-input">Your question</label>' +
      '<textarea id="acw-input" class="acw-input" rows="1" maxlength="500" placeholder="' + esc(cfg.placeholder) + '" autocomplete="off"></textarea>' +
      '<button class="acw-send" type="submit" aria-label="' + esc(cfg.send) + '">' +
      svgSend() +
      "</button>" +
      "</form>" +
      '<div class="acw-foot">' +
      '<span>' + esc(cfg.handoff) + '</span>' +
      '<a href="' +
      esc(cfg.whatsapp) +
      '" target="_blank" rel="noopener">WhatsApp</a>' +
      '<a href="mailto:' +
      esc(cfg.email) +
      '">Email</a>' +
      "</div>" +
      "</section>";
    document.body.appendChild(root);

    el.root = root;
    el.launcher = root.querySelector(".acw-launcher");
    el.panel = root.querySelector(".acw-panel");
    el.log = root.querySelector(".acw-log");
    el.chips = root.querySelector(".acw-chips");
    el.form = root.querySelector(".acw-composer");
    el.input = root.querySelector(".acw-input");
    el.send = root.querySelector(".acw-send");
    el.close = root.querySelector(".acw-close");

    el.launcher.addEventListener("click", function () {
      opened ? close() : open();
    });
    el.close.addEventListener("click", close);
    el.form.addEventListener("submit", function (e) {
      e.preventDefault();
      submit(el.input.value);
    });
    el.input.addEventListener("keydown", function (e) {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        submit(el.input.value);
      }
    });
    el.input.addEventListener("input", autosize);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && opened) close();
    });

    renderChips();
    addBubble("bot", cfg.greeting);
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function open() {
    opened = true;
    el.panel.hidden = false;
    el.root.classList.add("is-open");
    el.launcher.setAttribute("aria-expanded", "true");
    el.launcher.setAttribute("aria-label", cfg.close);
    if (window.matchMedia("(min-width: 521px)").matches) el.input.focus();
  }

  function close() {
    opened = false;
    el.panel.hidden = true;
    el.root.classList.remove("is-open");
    el.launcher.setAttribute("aria-expanded", "false");
    el.launcher.setAttribute("aria-label", cfg.ask);
    el.launcher.focus();
  }

  function autosize() {
    el.input.style.height = "auto";
    el.input.style.height = Math.min(el.input.scrollHeight, 120) + "px";
  }

  function renderChips() {
    el.chips.innerHTML = "";
    cfg.suggestions.forEach(function (text) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "acw-chip";
      b.textContent = text;
      b.addEventListener("click", function () {
        submit(text);
      });
      el.chips.appendChild(b);
    });
  }

  function addBubble(who, text) {
    var wrap = document.createElement("div");
    wrap.className = "acw-msg acw-" + who;
    var p = document.createElement("p");
    p.textContent = text;
    wrap.appendChild(p);
    el.log.appendChild(wrap);
    el.log.scrollTop = el.log.scrollHeight;
    return wrap;
  }

  function addHandoff() {
    var wrap = document.createElement("div");
    wrap.className = "acw-msg acw-bot acw-handoff";
    wrap.innerHTML =
      '<a href="' +
      esc(cfg.whatsapp) +
      '" target="_blank" rel="noopener">' + esc(cfg.whatsappLabel) + '</a>' +
      '<a href="mailto:' +
      esc(cfg.email) +
      '">' + esc(cfg.emailLabel) + '</a>';
    el.log.appendChild(wrap);
    el.log.scrollTop = el.log.scrollHeight;
  }

  function typing(on) {
    var existing = el.log.querySelector(".acw-typing");
    if (existing) existing.remove();
    if (!on) return;
    var wrap = document.createElement("div");
    wrap.className = "acw-msg acw-bot acw-typing";
    wrap.innerHTML = "<i></i><i></i><i></i>";
    el.log.appendChild(wrap);
    el.log.scrollTop = el.log.scrollHeight;
  }

  function submit(raw) {
    var text = String(raw || "").trim();
    if (!text || busy) return;
    if (!cfg.endpoint) {
      addBubble("bot", cfg.offline);
      return;
    }

    el.chips.innerHTML = "";
    addBubble("user", text);
    history.push({ role: "user", text: text });
    if (history.length > cfg.maxHistory) history = history.slice(-cfg.maxHistory);

    el.input.value = "";
    autosize();
    busy = true;
    el.send.disabled = true;
    el.input.disabled = true;
    typing(true);

    var controller = new AbortController();
    var timer = setTimeout(function () {
      controller.abort();
    }, 18000);

    fetch(cfg.endpoint, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ message: text, history: history.slice(0, -1) }),
      signal: controller.signal,
    })
      .then(function (res) {
        return res.json().then(function (data) {
          return { ok: res.ok, data: data };
        });
      })
      .then(function (out) {
        typing(false);
        var reply =
          out.ok && out.data && out.data.reply
            ? out.data.reply
            : (out.data && out.data.message) ||
              "Something went wrong. Reach Ahmed on WhatsApp or by email.";
        addBubble("bot", reply);
        if (out.ok && out.data && out.data.reply) {
          history.push({ role: "model", text: out.data.reply });
          if (history.length > cfg.maxHistory) history = history.slice(-cfg.maxHistory);
        } else {
          addHandoff();
        }
      })
      .catch(function () {
        typing(false);
        addBubble("bot", "I could not reach the server. Check your connection, or message Ahmed directly.");
        addHandoff();
      })
      .then(function () {
        clearTimeout(timer);
        busy = false;
        el.send.disabled = false;
        el.input.disabled = false;
        if (opened) el.input.focus();
      });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", build);
  } else {
    build();
  }
})();
