import { $ } from "../utils/dom.js";
import { iso, today, day } from "../utils/date.js";
import { HT } from "../utils/pixel.js";
import { S, save, phase, inv } from "../data/state.js";
import { PH, TK } from "../data/tasks.js";
import { burst, confetti } from "../components/effects.js";
import { openTimer } from "../components/timer.js";

let pk = null; // quest ที่เพิ่งติ๊ก (ใช้เล่น animation pop)

export function renderToday() {
  const tot = Math.max(1, day(S.start, S.exam));
  $("days").textContent = Math.max(0, day(today(), S.exam));
  $("timebar").style.width = Math.min(100, Math.max(0, day(S.start, today()) / tot * 100)) + "%";
  const pi = phase();
  $("phaseNow").textContent = `Now on Level ${pi + 1} · ${PH[pi][0]} (${PH[pi][1]})`;

  const td = S.done[today()] || [];
  $("tasks").innerHTML = TK.map(t => `<label class="task${td.includes(t.k) ? " done" : ""}"><input type="checkbox" data-k="${t.k}" ${td.includes(t.k) ? "checked disabled" : ""}><svg class="hbox ${td.includes(t.k) && t.k == pk ? "pop" : ""}" viewBox="0 0 24 24"><path d="${HT}"/></svg><div><b>${t.t} <span class="tag">${t.m} min</span></b><span>${t.d}</span></div></label>`).join("");
  $("todayStat").textContent = `${td.length}/5 · treats ${inv()}${td.length == 5 ? " · All clear, nice!" : ""}`;

  /* streak = จำนวนวันติดกันที่ทำ ≥ 3 quest */
  let st = 0, d = new Date();
  if (!td.length) d.setDate(d.getDate() - 1);
  for (;;) {
    const k = iso(new Date(d.getTime() - d.getTimezoneOffset() * 60000));
    if ((S.done[k] || []).length >= 3) { st++; d.setDate(d.getDate() - 1); } else break;
  }
  $("streak").textContent = st;
}

let rerender = () => {};

/* ติ๊ก / เอาติ๊กออก quest แล้วบันทึก */
function setDone(k, on) {
  const t = today();
  let a = S.done[t] || [];
  a = on ? [...new Set([...a, k])] : a.filter(x => x != k);
  S.done[t] = a;
  save();
  pk = on ? k : null;
  rerender();
  if (pk) {
    burst(document.querySelector('[data-k="' + k + '"] + .hbox'));
    if (a.length == 5) confetti();
  }
  pk = null;
}

export function initToday(onChange) {
  rerender = onChange;

  /* quest ที่มีจับเวลา: กด = เปิดหน้านับถอยหลัง (ถ้าเสร็จแล้วกดไม่ได้อีก จนกว่าจะขึ้นวันใหม่)
     quest ที่ timer:false (Speaking) ใช้ checkbox ติ๊กได้เลยเหมือนเดิม */
  $("tasks").addEventListener("click", e => {
    const row = e.target.closest(".task");
    if (!row) return;
    const k = row.querySelector("input").dataset.k;
    const task = TK.find(x => x.k == k);
    if (task.timer === false) {
      if ((S.done[today()] || []).includes(k)) e.preventDefault();   // กันเอาติ๊กออก
      return;
    }
    e.preventDefault();
    if ((S.done[today()] || []).includes(k)) return;   // ติ๊กแล้ว = ล็อกจนกว่าจะขึ้นวันใหม่
    openTimer(task, () => setDone(k, true));
  });

  $("tasks").addEventListener("change", e => {
    const k = e.target.dataset.k;
    if (k && e.target.checked) setDone(k, true);   // ติ๊กได้อย่างเดียว ไม่มีการเอาออก
  });
}
