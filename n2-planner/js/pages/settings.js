import { $ } from "../utils/dom.js";
import { S, save, earned } from "../data/state.js";
import { syncEnabled, signOut } from "../data/sync.js";
import { openLogin } from "./login.js";

export function renderSettings() {
  $("total").textContent = earned();
  $("start").value = S.start;
  $("exam").value = S.exam;
}

/* อัปเดตการ์ด Account ตามสถานะล็อกอิน (user = null ถ้ายังไม่ล็อกอิน) */
export function renderAccount(user, msg) {
  if (!syncEnabled) return;
  $("acct").hidden = false;
  $("acctOut").hidden = !!user;
  $("acctIn").hidden = !user;
  $("who").textContent = user ? user.email : "";
  if (msg !== undefined && msg !== null) $("acctMsg").textContent = msg;
}

export function initSettings(onChange) {
  $("start").onchange = e => { S.start = e.target.value; save(); onChange(); };
  $("exam").onchange = e => { S.exam = e.target.value; save(); onChange(); };

  if (!syncEnabled) return;
  $("openLogin").onclick = () => openLogin();
  $("outBtn").onclick = async () => { await signOut(); $("acctMsg").textContent = ""; };
}
