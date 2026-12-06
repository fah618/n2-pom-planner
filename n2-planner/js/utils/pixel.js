import { TR, WN } from "../data/sprites.js";

/* path หัวใจพิกเซล */
export const HT = "M4.5 3H10.5V6H13.5V3H19.5V6H22.5V12H19.5V15H16.5V18H13.5V21H10.5V18H7.5V15H4.5V12H1.5V6H4.5Z";
export const hearts = n => `<svg viewBox="0 0 24 24"><path d="${HT}"/></svg>`.repeat(n);

/* วาด sprite จาก grid ตัวอักษร -> SVG  (R = แถว, C = แผนที่สี, w = ความกว้าง px) */
export function px(R, C, w) {
  let r = "";
  R.forEach((row, y) => [...row].forEach((c, x) => {
    if (C[c]) r += `<rect x="${x}" y="${y}" width="1" height="1" fill="${C[c]}"/>`;
  }));
  return `<svg width="${w}" height="${Math.round(w * R.length / R[0].length)}" viewBox="0 0 ${R[0].length} ${R.length}" shape-rendering="crispEdges">${r}</svg>`;
}

export const treat = (i, w) => px(TR[i % 3][0], TR[i % 3][1], w);
export const spr = (k, w) => px(WN[k][0], WN[k][1], w);

/* น้องหมาจากไฟล์ SVG (img = path ไฟล์, w = ความกว้าง px) */
/* PUP_V = เลขเวอร์ชันของรูป: แก้ไฟล์ SVG แล้วเพิ่มเลขนี้ทีละ 1 เพื่อบังคับให้เบราว์เซอร์โหลดรูปใหม่ */
const PUP_V = 2;
export const pup = (img, w) => `<img class="pup" src="${img}?v=${PUP_V}" width="${w}" alt="" draggable="false">`;
