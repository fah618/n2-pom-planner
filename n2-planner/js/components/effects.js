import { hearts, treat } from "../utils/pixel.js";

/* หัวใจแตกกระจายรอบ element */
export function burst(el) {
  if (!el) return;
  const r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
  for (let i = 0; i < 8; i++) {
    const e = document.createElement("div");
    e.className = "fx";
    e.style.left = cx - 7 + "px";
    e.style.top = cy - 7 + "px";
    e.innerHTML = hearts(1).replace("<svg", '<svg width="14" height="14" fill="#e98a9b"');
    document.body.appendChild(e);
    const a = i / 8 * 6.28, d = 34 + Math.random() * 22;
    e.animate([
      { transform: "translate(0,0) scale(.3)", opacity: 1 },
      { transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d - 14}px) scale(1)`, opacity: 0 },
    ], { duration: 650, easing: "ease-out" }).onfinish = () => e.remove();
  }
}

/* confetti ตกเต็มจอ */
export function confetti() {
  const cols = ["#f6b8c2", "#e98a9b", "#fbd3bf", "#bfe3cf", "#fff1a8", "#c9d8ff"];
  for (let i = 0; i < 70; i++) {
    const e = document.createElement("div"), s = 6 + Math.random() * 8, c = cols[i % 6];
    e.className = "fx";
    e.style.left = Math.random() * 100 + "vw";
    e.style.top = "-24px";
    if (i % 4 == 0) e.innerHTML = hearts(1).replace("<svg", `<svg width="${s * 2}" height="${s * 2}" fill="${c}"`);
    else { e.style.width = s + "px"; e.style.height = s * 1.6 + "px"; e.style.background = c; }
    document.body.appendChild(e);
    e.animate([
      { transform: "translate(0,0) rotate(0)", opacity: 1 },
      { transform: `translate(${(Math.random() - .5) * 160}px,${innerHeight + 40}px) rotate(${Math.random() * 720}deg)`, opacity: .9 },
    ], { duration: 1800 + Math.random() * 1600, delay: Math.random() * 300, easing: "cubic-bezier(.2,.6,.4,1)", fill: "both" }).onfinish = () => e.remove();
  }
}

/* ขนมตกลงหาน้องหมา */
export function drop(p, i) {
  const r = p.getBoundingClientRect(), e = document.createElement("div");
  e.className = "fx";
  e.innerHTML = treat(i, 30);
  e.style.left = r.left + r.width / 2 - 15 + "px";
  e.style.top = r.top - 70 + "px";
  document.body.appendChild(e);
  e.animate([{ transform: "translateY(0)" }, { transform: `translateY(${r.height * .4 + 60}px)` }],
    { duration: 350, easing: "steps(5)", fill: "forwards" }).onfinish = () => e.remove();
}
