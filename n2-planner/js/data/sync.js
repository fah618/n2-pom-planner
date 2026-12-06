import { CONFIG } from "../config.js";
import { S, setSaveHook, replaceState } from "./state.js";

/* ล็อกอินด้วยอีเมล + รหัสผ่าน และซิงค์ state ขึ้น Supabase: ใครใหม่กว่า (S.u) ชนะ */
export const syncEnabled = !!(CONFIG.supabaseUrl && CONFIG.supabaseAnonKey);

let sb = null, user = null, timer = null;
let onRemote = () => {}, onAuth = () => {};

const fresh = () => ({ start: null, exam: null, done: {}, fed: 0 });
const lsGet = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
const lsSet = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e) {} };

async function push() {
  if (!sb || !user) return;
  const { error } = await sb.from("planner_state").upsert({ user_id: user.id, data: S, updated_at: new Date().toISOString() });
  onAuth(user, error ? "Sync failed — will retry on next change" : "Synced ✓");
}

async function pull() {
  if (!sb || !user) return;
  onAuth(user, "Syncing…");
  /* ถ้าเครื่องนี้เคยเป็นของอีกบัญชี ห้ามเอาข้อมูลเขาไปอัปขึ้นบัญชีนี้ */
  const last = lsGet("n2uid");
  if (last && last !== user.id) replaceState(fresh());
  lsSet("n2uid", user.id);

  const { data, error } = await sb.from("planner_state").select("data").eq("user_id", user.id).maybeSingle();
  if (error) { onAuth(user, "Couldn’t reach cloud"); return; }
  if (data && data.data && (data.data.u || 0) > (S.u || 0)) {
    replaceState(data.data);   // cloud ใหม่กว่า -> ใช้ของ cloud
    onRemote();
    onAuth(user, "Synced ✓ (loaded from cloud)");
  } else {
    await push();              // ในเครื่องใหม่กว่า / cloud ยังว่าง -> อัปโหลด
  }
}

export async function initSync({ onRemoteChange, onAuthChange }) {
  onRemote = onRemoteChange; onAuth = onAuthChange;
  if (!syncEnabled) return;
  let createClient;
  try { ({ createClient } = await import("https://esm.sh/@supabase/supabase-js@2")); }
  catch (e) { onAuth(null, "Cloud login unavailable right now (offline?)"); return; }
  sb = createClient(CONFIG.supabaseUrl, CONFIG.supabaseAnonKey);
  setSaveHook(() => { clearTimeout(timer); timer = setTimeout(push, 1500); });
  sb.auth.onAuthStateChange((_event, session) => {
    user = session ? session.user : null;
    onAuth(user, "");
    if (user) setTimeout(pull, 0);   // อย่า await supabase ใน callback นี้โดยตรง
  });
}

/* ---- auth ---- */
export const signUp = (email, password) => sb.auth.signUp({ email, password });
export const signIn = (email, password) => sb.auth.signInWithPassword({ email, password });
export const signInGoogle = () => sb.auth.signInWithOAuth({ provider: "google", options: { redirectTo: location.href.split("#")[0] } });

export async function signOut() {
  clearTimeout(timer);
  await push();                      // อัปโหลดของที่ค้างอยู่ก่อนออก
  await sb.auth.signOut();
  lsSet("n2uid", null);
  replaceState(fresh());             // เครื่องนี้ไม่เหลือข้อมูลของบัญชีที่ออก
  onRemote();
}
