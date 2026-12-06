/* timer:false = ไม่มีจับเวลา ติ๊กเสร็จได้เลย (ค่าเริ่มต้น = มีจับเวลาตามจำนวนนาที m) */
/* รายการ quest ประจำวัน + ชื่อเฟสการเรียน — แก้เนื้อหาที่นี่ */
export const PH = [
  ["Starting Point", "months 1–2"],
  ["Skill Up", "months 3–4"],
  ["Real Deal", "months 5–6"],
  ["Final Rehearsal", "month 7"],
];

export const TK = [
  { k: "vocab",  t: "Vocab",   d: "Review old words, then grab 20 new ones", m: 15 },
  { k: "gram",   t: "Grammar", d: "Learn 3 patterns, then write one sentence of your own for each", m: 15 },
  { k: "read",   t: "Reading", d: "Read 1–2 passages against the clock. Jot down new words", m: 30 },
  { k: "listen", t: "Listening", d: "Do a quick 聴解 set, then shadow one short clip", m: 15 },
  { k: "speak",  t: "Speaking with Amiko", d: "Chat for 15 minutes and try today’s grammar", m: 15, timer: false },
];
