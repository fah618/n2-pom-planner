import { loadState, saveState } from "../utils/storage.js";
import { today, day } from "../utils/date.js";
import { STG } from "./pet.js";

/* state กลาง: start, exam, done{วันที่:[quest]}, fed, fv, ft */
export const S = loadState() || { start: null, exam: null, done: {}, fed: 0 };
if (!S.start) S.start = today();
if (!S.exam) S.exam = "2027-07-04";

/* hook ให้ sync.js ผูกเข้ามา (กัน import วนกัน) */
let saveHook = null;
export const setSaveHook = f => { saveHook = f; };

/* บันทึกลงเครื่อง + แจ้ง sync ให้อัปโหลด */
export function save() {
  S.u = Date.now();
  saveState(S);
  if (saveHook) saveHook();
}

/* แทนที่ state ทั้งก้อน (ใช้ตอนดึงจาก cloud) — บันทึกเฉพาะในเครื่อง ไม่ส่งกลับขึ้น cloud */
export function replaceState(next) {
  Object.keys(S).forEach(k => delete S[k]);
  Object.assign(S, next);
  if (!S.start) S.start = today();
  if (!S.exam) S.exam = "2027-07-04";
  if (!S.done) S.done = {};
  saveState(S);
}

export function phase() {
  const tot = Math.max(1, day(S.start, S.exam));
  return Math.min(3, Math.max(0, Math.floor(day(S.start, today()) / tot * 4)));
}
export const earned = () => Object.values(S.done).reduce((a, b) => a + b.length, 0);
export const inv = () => Math.max(0, earned() - (S.fed || 0));

export function fullNow() {
  const f = S.fv == null ? 60 : S.fv;
  const h = S.ft ? (Date.now() - S.ft) / 36e5 : 0;
  return Math.max(0, f - h * 4);
}
export function stage() {
  let si = 0;
  STG.forEach((s, i) => { if ((S.fed || 0) >= s.at) si = i; });
  return si;
}
