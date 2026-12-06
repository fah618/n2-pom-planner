/* pixel art ทั้งหมด (grid ตัวอักษร + แผนที่สี)
   '.' = โปร่งใส, ตัวอักษรอื่น ๆ ดูสีใน palette ด้านล่าง */
export const K = "#5a4540";

/* ---- น้องหมา 3 ร่าง ---- */
export const PUP = ['...kkk..kkkk....','..kwwwkkwwwwk...','.kwwwwwwwwwwwkk.','.kwwwwwwwwwwwwwk','kwwwwwwwwwwwwwwk','kwwwwwwwwwwwwwwk','kwwwwwwwwwwwwwwk','kwwwwkwwwwwkwwwk','kwppwwwwwwwwppwk','kwwwwwwwkwwwwwwk','kwwwwwwkpkwwwwwk','.kwwwwwwwwwwwwk.','..kkwwwwwwwwkk..','....kkkkkkkk....'];
export const PUP2 = ['...kkk..kkkk....','ookwwwkkwwwwk...','.kwwwwwwwwwwwkk.','.kwwwwwhwhwwwwwk','kwwwwwhhhhhwwwwk','kwwwwwwhhhwwwwwk','kwwwwwwwhwwwwwwk','kwwwwkwwwwwkkwwk','kpppwwwwwwwwwpwk','kwwwwwwwkwwwwwwk','kwwwwwwkpkwwwwwk','.kwwwwwwwwwwwwk.','..kkwwwwwwwwkk..','....kkkkkkkk....'];
export const POM = ['..f.........f........','.fgf.......fgf.......','..f.........f........','..kk........kk.......','.kwkkkkkkkkkkwk......','.kwwkkkkkkkkwwk......','kwwwwwwwwwwwwwwk..kk.','kwwwwwwwfwwwwwwk.kffk','kwwwwwwfgfwwwwwkkwwwk','kwwwwwwwfwwwwwwkkwwwk','kwwwebwwwwebwwwkkwwwk','kwwwuuwwwwuuwwwkkwwwk','kwppcccckccccppk.kwwk','kwwwccckpkcccwwk..kk.','.kwwwwwwwwwwwwk......','..kwwwwwwwwwwk.......','..kkcccccccckk.......','....kkkkkkkk.........'];

export const C1 = { k: K, w: "#fff", p: "#f9b8c4", o: "#f4a9a0" };
export const C2 = { ...C1, h: "#f48fb1" };
export const C3 = { k: K, w: "#fdd9e2", c: "#fff6ee", p: "#f4a3b8", f: "#f78fb3", g: "#ffe27a", e: "#fff", b: "#8fd0ff", u: "#3a78d8" };

/* ---- ขนม (วนเป็นรอบ 3 แบบ) ---- */
export const TR = [
  [['.kk.....kk.','kwwkkkkkwwk','kwwwwwwwwwk','kwwkkkkkwwk','.kk.....kk.'], { k: K, w: "#fff3df" }],
  [['..kkkkk..','.kbbbbbk.','kbbdbbdbk','kbbbbbbbk','kbdbbbbbk','kbbbbdbbk','.kbbbbbk.','..kkkkk..'], { k: K, b: "#f2c38a", d: "#8a5a3c" }],
  [['..kkkk...k.','.kbbbbk.kbk','kbwkbbbkbbk','kbbbbbbbbbk','.kbbbbk.kbk','..kkkk...k.'], { k: K, b: "#8fc9e8", w: "#fff" }],
];

/* ---- ของตกแต่งหน้าต่าง / ห้อง ---- */
export const WN = {
  cloud: [['..www..','.wwwww.','wwwwwww'], { w: "#fff" }],
  sun:   [['.yyy.','yyyyy','yyyyy','yyyyy','.yyy.'], { y: "#ffd45e" }],
  moon:  [['..yyy.','.yy...','yy....','yy....','.yy...','..yyy.'], { y: "#fff3a8" }],
  star:  [['.w.','www','.w.'], { w: "#fff" }],
};
export const CH = [['..y..y..y..','..k..k..k..','.kkkkkkkkk.','..kyyyyyk..','...kyyyk...','....kyk....','.....k.....'], { k: K, y: "#ffd45e" }];

/* ---- ไอคอนในหน้าต่าง Partner: กุญแจ + ประกาย ---- */
export const LK = [['..kkkk..','.kk..kk.','.k....k.','.k....k.','kkkkkkkk','kkkkkkkk','kkk..kkk','kkk..kkk','kkkkkkkk','kkkkkkkk'], { k: "#fff" }];
export const SPK = [['..k..','..k..','kkkkk','..k..','..k..'], { k: K }];
export const MOT = [['..k...k...k.','.k...k...k..','k...k...k...'], { k: "#e98a9b" }];
