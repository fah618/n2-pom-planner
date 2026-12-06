import { $ } from "../utils/dom.js";
import { px, spr } from "../utils/pixel.js";
import { CH } from "../data/sprites.js";

/* วาดห้องตามร่างของน้องหมา (ร่าง 3 = ห้องกลางคืน) */
export function drawRoom(si) {
  const g = si >= 2, r = $("room");
  const ab = (l, t, h, c) => `<span class="ab ${c || ""}" style="left:${l}px;top:${t}px">${h}</span>`;
  r.className = "room " + (g ? "r3" : "r1");
  const w = g
    ? ab(46, 8, spr("moon", 20)) + ab(8, 12, spr("star", 9), "tw") + ab(28, 46, spr("star", 9), "tw") + ab(50, 60, spr("star", 9), "tw") + ab(14, 72, spr("star", 9), "tw")
    : ab(44, 6, spr("sun", 22)) + ab(4, 44, spr("cloud", 34));
  $("win").innerHTML = w;
  $("deco").innerHTML = g
    ? `<div class="win w2">${w}</div><div class="chan"><i></i>${px(CH[0], CH[1], 50)}</div>` +
      [12, 28, 44, 60, 76, 90].map((l, i) => `<span class="sp" style="left:${l}%;animation-delay:${i * .4}s">${spr("star", 9)}</span>`).join("")
    : "";
}
