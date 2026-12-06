import { $ } from "../utils/dom.js";
import { px } from "../utils/pixel.js";
import { STG, TIMER_MSG as M } from "../data/pet.js";
import { stage } from "../data/state.js";

/* หน้าจับเวลานับถอยหลัง (overlay) พร้อมน้องปอมคอยเชียร์
   ใช้เวลาจริงจาก Date.now() เลยไม่เพี้ยนแม้แท็บอยู่เบื้องหลัง */
let total = 0, left = 0, endAt = 0, running = false, finished = false;
let tick = null, cheer = null, onDone = null, half = false, last = false;

const fmt = s => { s = Math.max(0, Math.ceil(s)); return String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0"); };
const pick = a => a[Math.floor(Math.random() * a.length)];
const say = t => { $("tmBub").textContent = t; };
const remaining = () => running ? (endAt - Date.now()) / 1000 : left;

function beep() {
  try {
    const ac = new (window.AudioContext || window.webkitAudioContext)();
    [0, .25, .5].forEach((d, i) => {
      const o = ac.createOscillator(), g = ac.createGain();
      o.type = "square"; o.frequency.value = i == 2 ? 880 : 660; g.gain.value = .06;
      o.connect(g); g.connect(ac.destination);
      o.start(ac.currentTime + d); o.stop(ac.currentTime + d + .18);
    });
  } catch (e) {}
  try { navigator.vibrate && navigator.vibrate([200, 100, 200]); } catch (e) {}
}

function update() {
  const rem = remaining();
  $("tmTime").textContent = fmt(rem);
  $("tmBar").style.width = Math.min(100, Math.max(0, (1 - rem / total) * 100)) + "%";
  if (!running) return;
  if (rem <= 0) { finish(); return; }
  if (!half && rem <= total / 2) { half = true; say(M.half); }
  if (!last && total >= 180 && rem <= 60) { last = true; say(M.last); }
}

function stopLoops() { clearInterval(tick); clearInterval(cheer); }

function finish() {
  running = false; finished = true; left = 0;
  stopLoops();
  update();
  say(M.done);
  beep();
  $("tmPause").textContent = "Collect treat";
  $("tmQuit").hidden = true;
  popup(false);
}

const popup = on => { $("tmPop").hidden = !on; };

function close() {
  popup(false);
  stopLoops();
  running = false;
  $("timer").hidden = true;
}

export function openTimer(task, done) {
  total = left = task.m * 60;
  onDone = done; running = true; finished = false; half = last = false;
  endAt = Date.now() + left * 1000;
  $("tmTask").textContent = `${task.t} · ${task.m} min`;
  const st = STG[stage()];   // น้องหมาร่างปัจจุบันตาม progress
  $("tmPet").innerHTML = px(st.s[0], st.s[1], Math.min(st.w, 150));
  $("tmPause").textContent = "Pause";
  $("tmQuit").hidden = false;
  $("timer").hidden = false;
  say(pick(M.start));
  update();
  stopLoops();
  tick = setInterval(update, 250);
  cheer = setInterval(() => { if (running && !finished) say(pick(M.cheer)); }, 20000);
}

export function initTimer() {
  $("tmPause").onclick = () => {
    if (finished) { const cb = onDone; close(); if (cb) cb(); return; }
    if (running) {
      left = (endAt - Date.now()) / 1000; running = false;
      $("tmPause").textContent = "Resume"; say(M.pause);
    } else {
      endAt = Date.now() + left * 1000; running = true;
      $("tmPause").textContent = "Pause"; say(M.resume);
    }
    update();
  };
  /* Quit: ถ้าเริ่มนับไปแล้วให้ถามด้วย popup ในแอป (ไม่ใช้ confirm ของ browser) */
  $("tmQuit").onclick = () => {
    if (!finished && remaining() < total - 1) popup(true);
    else close();
  };
  $("tmPopYes").onclick = close;
  $("tmPopNo").onclick = () => popup(false);
  document.addEventListener("keydown", e => {
    if (e.key == "Escape" && !$("tmPop").hidden) popup(false);
  });
}
