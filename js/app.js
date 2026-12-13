(function () {
  "use strict";

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const fmt = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  const norm = (s) => String(s).toLowerCase().replace(/[’‘]/g, "'").replace(/[.!?,]+$/, "").replace(/\s+/g, " ").trim();

  const store = {
    get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage unavailable */ } }
  };

  const LETTERS = ["a", "b", "c", "d", "e"];

  /* ---------- Quiz rendering ---------- */

  function renderItem(item, id, n) {
    const num = `<span class="qnum">${n}.</span>`;
    if (item.type === "mc") {
      const opts = item.options.map((o, i) =>
        `<label><input type="radio" name="${id}" value="${i}"><span>${LETTERS[i]}. ${esc(o)}</span></label>`).join("");
      return `<div class="q en" data-type="mc" data-answer="${item.answer}">
        <div class="qtext">${num}${fmt(item.q)}</div><div class="opts${item.row ? " row" : ""}">${opts}</div></div>`;
    }
    if (item.type === "fill") {
      const text = fmt(item.q).replace("___", '<input type="text" autocomplete="off" autocapitalize="off" spellcheck="false">');
      return `<div class="q en" data-type="fill" data-answer='${esc(JSON.stringify(item.answer))}'>
        <div class="qtext">${num}${text}</div></div>`;
    }
    if (item.type === "select") {
      const text = fmt(item.q).replace("…", "@@");
      return `<div class="q en" data-type="select" data-answer="${esc(item.answer)}" data-bank="1">
        <div class="qtext">${num}${text}</div></div>`;
    }
    if (item.type === "open") {
      let boxes = "";
      for (let i = 0; i < item.lines; i++) {
        const label = item.labels ? `<div>${esc(item.labels[i])}</div>` : "";
        boxes += `${label}<textarea rows="2" placeholder="Write your answer in English…"></textarea>`;
      }
      return `<div class="q en" data-type="open" data-accept='${esc(JSON.stringify(item.accept))}' data-model='${esc(JSON.stringify(item.model))}'>
        <div class="qtext">${num}${fmt(item.q)}</div>${boxes}</div>`;
    }
    return "";
  }

  function renderQuiz(root, quiz, id) {
    let html = "";
    if (quiz.article) {
      html += `<div class="panel article en"><h2>${esc(quiz.article.title)}</h2>` +
        quiz.article.paragraphs.map((p, i) => `<p><span class="pnum">${i + 1}</span>${esc(p)}</p>`).join("") + `</div>`;
    }
    quiz.sections.forEach((sec, si) => {
      html += `<div class="panel"><h2 class="en">${esc(sec.title)}</h2><p class="section-instr en">${esc(sec.instr)}</p>`;
      if (sec.bank) html += `<div class="bank">${sec.bank.map((w) => `<span>${esc(w)}</span>`).join("")}</div>`;
      let sectionHtml = sec.items.map((it, ii) => renderItem(it, `${id}-${si}-${ii}`, ii + 1)).join("");
      if (sec.bank) {
        const options = `<option value="">—</option>` + sec.bank.map((w) => `<option value="${esc(w)}">${esc(w)}</option>`).join("");
        sectionHtml = sectionHtml.replace(/@@/g, `<select>${options}</select>`);
      }
      html += sectionHtml + `</div>`;
    });
    html += `<div class="actions"><button class="btn" data-act="check">בדיקת תשובות ✔</button>
      <button class="btn secondary" data-act="reset">התחלה מחדש ↻</button></div>
      <div class="result" hidden></div>`;
    root.innerHTML = html;

    root.querySelector('[data-act="check"]').addEventListener("click", () => check(root, id));
    root.querySelector('[data-act="reset"]').addEventListener("click", () => renderQuiz(root, quiz, id));
  }

  function setState(q, state, feedback) {
    q.classList.remove("ok", "bad", "info");
    q.classList.add(state);
    const old = q.querySelector(".fb");
    if (old) old.remove();
    const fb = document.createElement("div");
    fb.className = "fb";
    fb.innerHTML = feedback;
    q.appendChild(fb);
  }

  function isAnswered(q) {
    const type = q.dataset.type;
    if (type === "mc") return !!q.querySelector("input:checked");
    if (type === "fill") return q.querySelector("input").value.trim() !== "";
    if (type === "select") return q.querySelector("select").value !== "";
    return [...q.querySelectorAll("textarea")].every((a) => a.value.trim() !== "");
  }

  function check(root, id) {
    const box = root.querySelector(".result");
    const questions = [...root.querySelectorAll(".q")];
    questions.forEach((q) => q.classList.remove("missing"));
    const missing = questions.filter((q) => !isAnswered(q));
    if (missing.length) {
      missing.forEach((q) => q.classList.add("missing"));
      box.textContent = `יש עוד ${missing.length} שאלות ללא תשובה. ענו על כל השאלות כדי לבדוק.`;
      box.classList.remove("great");
      box.hidden = false;
      missing[0].scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    let correct = 0, total = 0;
    root.querySelectorAll(".q").forEach((q) => {
      const type = q.dataset.type;
      if (type === "mc") {
        total++;
        const ans = Number(q.dataset.answer);
        const chosen = q.querySelector("input:checked");
        q.querySelectorAll("label").forEach((l, i) => {
          l.classList.remove("correct", "wrong");
          if (i === ans) l.classList.add("correct");
          else if (chosen && Number(chosen.value) === i) l.classList.add("wrong");
        });
        if (chosen && Number(chosen.value) === ans) { correct++; setState(q, "ok", "✔ נכון!"); }
        else setState(q, "bad", chosen ? "✘ לא מדויק – התשובה הנכונה מסומנת בירוק" : "✘ לא נבחרה תשובה");
      } else if (type === "fill" || type === "select") {
        total++;
        const accepted = type === "fill" ? JSON.parse(q.dataset.answer) : [q.dataset.answer];
        const el = q.querySelector(type === "fill" ? "input" : "select");
        const val = norm(el.value);
        if (val && accepted.some((a) => norm(a) === val)) { correct++; setState(q, "ok", "✔ נכון!"); }
        else setState(q, "bad", `✘ התשובה הנכונה: <span class="en">${esc(accepted[0])}</span>`);
      } else if (type === "open") {
        const accept = JSON.parse(q.dataset.accept);
        const model = JSON.parse(q.dataset.model);
        const areas = [...q.querySelectorAll("textarea")];
        const good = areas.every((a, i) => a.value.trim().length > 2 && new RegExp(accept[i][0], "i").test(a.value));
        const modelHtml = `<div class="model en"><strong>Sample answer:</strong><br>${model.map(esc).join("<br>")}</div>`;
        setState(q, good ? "ok" : "info",
          (good ? "👍 נראה שהתשובה כוללת את הרעיון המרכזי. " : "💡 השוו את התשובה שלכם לתשובה לדוגמה. ") + modelHtml);
      }
    });

    const pct = total ? Math.round((correct / total) * 100) : 0;
    let msg = "כל הכבוד, אפשר ללמוד על זה עוד קצת! 💪";
    if (pct >= 90) msg = "מצוין! אתם מוכנים 🌟";
    else if (pct >= 70) msg = "יופי! כמעט מושלם 👏";
    else if (pct >= 50) msg = "התקדמות טובה, נסו שוב לשפר 🙂";
    box.textContent = `ענית נכון על ${correct} מתוך ${total} שאלות (${pct}%). ${msg}`;
    box.classList.toggle("great", pct >= 70);
    box.hidden = false;

    const prev = store.get("best:" + id);
    if (!prev || pct > prev.pct) store.set("best:" + id, { pct });
    box.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  /* ---------- Writing ---------- */

  function renderWriting(root) {
    root.innerHTML = window.WRITING.map((t) => `
      <div class="panel" data-task="${t.id}">
        <h2 class="en">${esc(t.title)}</h2>
        <p class="en"><strong>${esc(t.prompt)}</strong></p>
        <p class="section-instr">שאלות שיעזרו לכם:</p>
        <ul class="guide-q">${t.questions.map((q) => `<li>${esc(q)}</li>`).join("")}</ul>
        <textarea class="en" rows="8" placeholder="Start writing here…"></textarea>
        <div class="counter"><span class="pill" data-s>משפטים: 0</span><span class="pill" data-w>מילים: 0</span></div>
        <ul class="checklist">
          <li><label><input type="checkbox"> התחלתי כל משפט באות גדולה וסיימתי בנקודה</label></li>
          <li><label><input type="checkbox"> השתמשתי ב-<span class="en">he / she</span> + פועל עם <span class="en">s</span> (<span class="en">lives, goes, likes</span>)</label></li>
          <li><label><input type="checkbox"> השתמשתי לפחות ב-3 מילים מרשימת המילים</label></li>
          <li><label><input type="checkbox"> קראתי שוב ובדקתי איות</label></li>
        </ul>
        <div class="actions"><button class="btn secondary" data-sample>הצג דוגמה לתשובה</button></div>
        <div class="sample en" hidden><strong>Sample:</strong><br>${esc(t.sample)}</div>
      </div>`).join("");

    root.querySelectorAll("[data-task]").forEach((panel) => {
      const key = "draft:" + panel.dataset.task;
      const area = panel.querySelector("textarea");
      const s = panel.querySelector("[data-s]");
      const w = panel.querySelector("[data-w]");
      area.value = store.get(key) || "";
      const update = () => {
        const text = area.value.trim();
        const sentences = text ? text.split(/[.!?]+/).filter((x) => x.trim().length > 1).length : 0;
        const words = text ? text.split(/\s+/).length : 0;
        s.textContent = "משפטים: " + sentences;
        w.textContent = "מילים: " + words;
        s.classList.toggle("good", sentences >= 5);
        store.set(key, area.value);
        if (sentences >= 5) store.set("best:writing", { pct: 100 });
      };
      area.addEventListener("input", update);
      update();
      panel.querySelector("[data-sample]").addEventListener("click", () => {
        panel.querySelector(".sample").hidden = false;
      });
    });
  }

  /* ---------- Word list ---------- */

  function renderWords(root) {
    const rows = window.WORDS.map((w, i) =>
      `<tr><td>${i + 1}</td><td class="w"><span class="wtext">${esc(w[0])}</span><button class="speak" type="button" data-word="${esc(w[0])}" aria-label="Listen to ${esc(w[0])}" title="Listen">🔊</button></td><td class="t">${esc(w[1])}</td></tr>`).join("");
    root.innerHTML = `
      <div class="toolbar">
        <button class="btn secondary" id="hide">בדקו את עצמכם: הסתר תרגום</button>
      </div>
      <table class="words"><thead><tr><th>#</th><th>Word</th><th>תרגום</th></tr></thead><tbody>${rows}</tbody></table>`;
    const tbody = root.querySelector("tbody");
    const hideBtn = root.querySelector("#hide");
    let hidden = false;
    hideBtn.addEventListener("click", () => {
      hidden = !hidden;
      tbody.querySelectorAll("td.t").forEach((td) => td.classList.toggle("hidden", hidden));
      hideBtn.textContent = hidden ? "הצג תרגום" : "בדקו את עצמכם: הסתר תרגום";
    });
    tbody.addEventListener("click", (e) => {
      const btn = e.target.closest(".speak");
      if (btn) { speak(btn.dataset.word); return; }
      if (e.target.classList.contains("t")) e.target.classList.remove("hidden");
    });
  }

  function speak(word) {
    if (!("speechSynthesis" in window)) {
      alert("הדפדפן שלך לא תומך בהשמעה.");
      return;
    }
    const utter = new SpeechSynthesisUtterance(word.replace(/\(.*?\)/g, "").replace(/\.\.\./g, "").replace(/\?/g, "").trim());
    utter.lang = "en-US";
    utter.rate = 0.85;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utter);
  }

  /* ---------- Home progress ---------- */

  function renderProgress() {
    document.querySelectorAll("[data-progress]").forEach((card) => {
      const ids = card.dataset.progress.split(",");
      const done = ids.map((i) => store.get("best:" + i)).filter(Boolean);
      if (!done.length) return;
      const avg = Math.round(done.reduce((a, b) => a + b.pct, 0) / ids.length);
      const badge = document.createElement("span");
      badge.className = "progress-badge";
      badge.textContent = "✔ " + avg + "%";
      card.appendChild(badge);
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("[data-quiz]").forEach((root) => {
      const id = root.dataset.quiz;
      if (window.QUIZZES[id]) renderQuiz(root, window.QUIZZES[id], id);
    });
    const writing = document.querySelector("[data-writing]");
    if (writing) renderWriting(writing);
    const words = document.querySelector("[data-words]");
    if (words) renderWords(words);
    renderProgress();
  });
})();
