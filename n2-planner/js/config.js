/* ตั้งค่า Supabase — ดูวิธีใน README หัวข้อ "ล็อกอิน + ซิงค์ข้อมูล"
   ปล่อยว่างไว้ = เว็บใช้งานได้ปกติแต่เก็บเซฟในเครื่องเท่านั้น
   (anon key ใส่ในโค้ดฝั่งเว็บได้ ไม่ใช่ความลับ ตราบใดที่เปิด Row Level Security ตาม supabase/schema.sql) */
export const CONFIG = {
  supabaseUrl: "",      // เช่น "https://xxxx.supabase.co"
  supabaseAnonKey: "",  // anon public key
  googleLogin: false,   // true = โชว์ปุ่ม Google (ต้องเปิด Google provider ใน Supabase ก่อน)
};
