import { $ } from "../utils/dom.js";
import { px, treat } from "../utils/pixel.js";
import { S, save, inv, fullNow, stage } from "../data/state.js";
import { STG, MSG } from "../data/pet.js";
import { drawRoom } from "../components/room.js";
import { burst, confetti, drop } from "../components/effects.js";

let pv = null; // ร่างที่กำลัง "Preview" (null = ร่างจริง)

export function renderPet() {
  const f = S.fed || 0, si = stage(), s = STG[si], nx = STG[si + 1], fl = Math.round(fullNow()), n = inv();
  const vi = pv == null ? si : pv, vs = STG[vi];
  $("pet").innerHTML = px(vs.s[0], vs.s[1], vs.w);
  drawRoom(vi);

  $("stName").textContent = s.n;
  $("stNext").textContent = nx ? `${nx.at - f} more treats to ${nx.n}` : "Fully grown!";
  $("grow").style.width = (nx ? (f - s.at) / (nx.at - s.at) * 100 : 100) + "%";
  $("full").style.width = fl + "%";
  $("fullTx").textContent = fl + "%";
  $("inv").innerHTML = n
    ? Array.from({ length: Math.min(n, 8) }, (_, j) => treat(f + j, 26)).join("") + (n > 8 ? " +" + (n - 8) : "")
    : "None yet. Clear a quest first!";
  $("feed").disabled = !n || fl >= 100;

  const M = fl < 25 ? MSG.hungry : fl < 60 ? MSG.ok : MSG.happy;
  $("bub").textContent = M[Math.floor(Date.now() / 36e5) % 4];
  if (pv != null) $("bub").textContent = "You’ll get here soon. Keep going!";
  $("pvBtn").textContent = pv == null ? "Preview forms" : `${pv + 1}/3 ${STG[pv].n}`;
}

const flash = () => {
  $("room").classList.add("flash");
  setTimeout(() => $("room").classList.remove("flash"), 1100);
};

export function initPet(onChange) {
  $("pvBtn").onclick = () => {
    pv = pv == null ? 0 : pv == 2 ? null : pv + 1;
    renderPet();
    if (pv != null) { flash(); if (pv == 2) confetti(); }
  };

  $("feed").onclick = () => {
    if (!inv()) return;
    pv = null;
    const s0 = stage(), ti = S.fed || 0;
    S.fv = Math.min(100, fullNow() + 25);
    S.ft = Date.now();
    S.fed = ti + 1;
    save();
    onChange();
    const p = $("pet");
    drop(p, ti);
    setTimeout(() => {
      p.animate([{ transform: "translateY(0)" }, { transform: "translateY(-20px)" }, { transform: "translateY(0)" }], { duration: 450, easing: "steps(4)" });
      burst(p);
      $("bub").textContent = "Yum! Thanks for studying!";
      if (stage() > s0) {
        confetti();
        flash();
        $("bub").textContent = "I grew up thanks to you!";
      }
    }, 350);
  };
}
