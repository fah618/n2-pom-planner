import { $ } from "../utils/dom.js";
import { px, pup, treat, hearts } from "../utils/pixel.js";
import { S, save, inv, fullNow, stage } from "../data/state.js";
import { STG, MSG } from "../data/pet.js";
import { LK, SPK, MOT } from "../data/sprites.js";
import { drawRoom } from "../components/room.js";
import { burst, confetti, drop } from "../components/effects.js";

export function renderPet() {
  const f = S.fed || 0, si = stage(), s = STG[si], nx = STG[si + 1], fl = Math.round(fullNow()), n = inv();
  $("pet").innerHTML = pup(s.img, s.w);
  drawRoom(si);

  $("stName").textContent = s.n;
  $("stNext").textContent = nx ? `${nx.at - f} more treats to ${nx.n}` : "Fully grown!";
  $("grow").style.width = (nx ? (f - s.at) / (nx.at - s.at) * 100 : 100) + "%";
  $("full").style.width = fl + "%";
  $("fullTx").textContent = fl + "%";
  /* ช่องขนม: กดขนมในช่องเพื่อให้อาหาร (ช่องว่างเติมให้ครบอย่างน้อย 4 ช่อง) */
  const full = fl >= 100, shown = Math.min(n, 8), slots = Math.max(4, shown + (shown % 4 ? 4 - shown % 4 : 0));
  $("inv").innerHTML = Array.from({ length: slots }, (_, j) => j < shown
    ? `<button class="tile" data-j="${j}" aria-label="Feed this treat"${full ? " disabled" : ""}>${treat(f + j, 48)}</button>`
    : `<div class="tile empty"></div>`).join("");
  $("invHint").textContent = !n ? "Clear a quest to earn treats!" : full ? "I’m full! Try again later" : `${n} treat${n > 1 ? "s" : ""} · tap one to feed`;

  const M = fl < 25 ? MSG.hungry : fl < 60 ? MSG.ok : MSG.happy;
  $("bub").textContent = M[Math.floor(Date.now() / 36e5) % 4];
  renderPartner();
}

/* popup Partner: ร่างที่ยังไม่ถึงจะเป็นเงาดำ + กุญแจ */
function renderPartner() {
  const si = stage(), W = [84, 100, 112];
  $("pvMini").innerHTML = pup(STG[0].img, 52);
  $("pvFx").innerHTML = px(MOT[0], MOT[1], 28);
  $("pvH1").innerHTML = $("pvH2").innerHTML = hearts(1);
  const spk = c => `<span class="pv-sp ${c}">${px(SPK[0], SPK[1], 12)}</span>`;
  const item = (s, i) => {
    const lock = i > si;
    const art = pup(s.img, W[i]);
    const pill = i == si ? "on" : lock ? "" : "have";
    return `<div class="pv-f"><div class="pv-fig${lock ? " lock" : ""}">${art}${lock ? `<span class="pv-lock">${px(LK[0], LK[1], 22)}</span>` : ""}${i == 2 ? spk("a") + spk("b") : ""}${i == 0 ? `<span class="pv-mot">${px(MOT[0], MOT[1], 28)}</span>` : ""}</div><div class="pv-pill ${pill}">Form ${i + 1}</div><div class="pv-need">${lock ? s.at + " treats" : "\u00a0"}</div></div>`;
  };
  $("pvGrid").innerHTML = STG.map(item).join('<i class="pv-ar"></i>');
}

const closePartner = () => { $("pvPop").hidden = true; };

const flash = () => {
  $("room").classList.add("flash");
  setTimeout(() => $("room").classList.remove("flash"), 1100);
};

export function initPet(onChange) {
  $("pvBtn").onclick = () => { renderPartner(); $("pvPop").hidden = false; };
  $("pvX").onclick = closePartner;
  $("pvPop").addEventListener("click", e => { if (e.target == $("pvPop")) closePartner(); });
  document.addEventListener("keydown", e => { if (e.key == "Escape") closePartner(); });

  /* กดขนมในช่อง = ให้อาหาร 1 ชิ้น */
  $("inv").addEventListener("click", e => {
    const t = e.target.closest(".tile[data-j]");
    if (!t || t.disabled || !inv() || fullNow() >= 100) return;
    feed(+t.dataset.j);
  });

  function feed(j) {
    const s0 = stage(), ti = S.fed || 0;
    S.fv = Math.min(100, fullNow() + 25);
    S.ft = Date.now();
    S.fed = ti + 1;
    save();
    onChange();
    const p = $("pet");
    drop(p, ti + j);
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
  }
}
