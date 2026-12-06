import { $ } from "../utils/dom.js";
import { px } from "../utils/pixel.js";
import { STG } from "../data/pet.js";
import { stage } from "../data/state.js";
import { CONFIG } from "../config.js";
import { syncEnabled, signIn, signUp, signInGoogle } from "../data/sync.js";

/* หน้าล็อกอิน: โผล่เมื่อเปิดเว็บแล้วยังไม่ได้ล็อกอิน (เลือก "Continue without account" เพื่อใช้แบบเก็บในเครื่องได้) */
const GK = "n2guest";
const isGuest = () => { try { return localStorage.getItem(GK) == "1"; } catch (e) { return false; } };
const setGuest = on => { try { on ? localStorage.setItem(GK, "1") : localStorage.removeItem(GK); } catch (e) {} };

let mode = "in"; // "in" = ล็อกอิน, "up" = สมัคร

function setMode(m) {
  mode = m;
  $("lgTabIn").classList.toggle("on", m == "in");
  $("lgTabUp").classList.toggle("on", m == "up");
  $("lgGo").textContent = m == "in" ? "Log in" : "Create account";
  $("lgPw").autocomplete = m == "in" ? "current-password" : "new-password";
  $("lgMsg").textContent = "";
}

/* เรียกก่อน initSync: ถ้าเปิดระบบ cloud และไม่ใช่ guest -> โชว์หน้าล็อกอินแบบ "กำลังเช็ค" กันหน้าแอปวูบ */
export function initLogin() {
  const st = STG[stage()];
  $("lgPet").innerHTML = px(st.s[0], st.s[1], Math.min(st.w, 130));
  $("lgGg").hidden = !CONFIG.googleLogin;
  if (syncEnabled && !isGuest()) { $("login").hidden = false; $("lgBody").hidden = true; $("lgLoad").hidden = false; }

  $("lgTabIn").onclick = () => setMode("in");
  $("lgTabUp").onclick = () => setMode("up");
  $("lgGo").onclick = submit;
  $("lgPw").onkeydown = e => { if (e.key == "Enter") submit(); };
  $("lgGuest").onclick = () => { setGuest(true); $("login").hidden = true; };
  $("lgGg").onclick = () => signInGoogle();
  setMode("in");
}

/* เรียกทุกครั้งที่สถานะล็อกอินเปลี่ยน */
export function gate(user, msg) {
  if (!syncEnabled) { $("login").hidden = true; return; }
  $("lgLoad").hidden = true; $("lgBody").hidden = false;
  if (user) { setGuest(false); $("login").hidden = true; return; }
  const show = !isGuest();
  if (show && $("login").hidden) setMode("in");   // เปิดหน้าใหม่ทุกครั้งให้เริ่มที่แท็บ Log in
  $("login").hidden = !show;
  if (msg) $("lgMsg").textContent = msg;
}

/* ปุ่ม Log in ในหน้า Settings */
export function openLogin() {
  setGuest(false);
  setMode("in");
  $("lgLoad").hidden = true; $("lgBody").hidden = false;
  $("login").hidden = false;
}

/* popup แจ้งเตือนในหน้าล็อกอิน (#lgPop) */
function showPopup(text) {
  $("lgPopText").textContent = text;
  $("lgPop").hidden = false;
  $("lgPopOk").onclick = () => { $("lgPop").hidden = true; };
}

async function submit() {
  const email = $("lgEmail").value.trim(), pw = $("lgPw").value;
  if (!email || !pw) { $("lgMsg").textContent = "Enter your email and password."; return; }
  if (mode == "up" && pw.length < 6) { $("lgMsg").textContent = "Password needs at least 6 characters."; return; }
  $("lgGo").disabled = true; $("lgMsg").textContent = "One moment…";
  try {
    const { data, error } = mode == "in" ? await signIn(email, pw) : await signUp(email, pw);
    if (error) $("lgMsg").textContent = error.message;
    else if (mode == "up" && !data.session) { $("lgPw").value = ""; setMode("in"); showPopup("All set! Check your inbox to verify your email."); }
    else { $("lgPw").value = ""; $("lgMsg").textContent = ""; }   // สำเร็จ -> gate() จะปิดหน้านี้เอง
  } catch (e) { $("lgMsg").textContent = "Something went wrong. Try again."; }
  $("lgGo").disabled = false;
}
