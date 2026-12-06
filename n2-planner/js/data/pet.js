import { PUP, PUP2, POM, C1, C2, C3 } from "./sprites.js";

/* ร่างของน้องหมา: at = จำนวนขนมสะสมที่ต้องใช้, w = ความกว้างตอนแสดง */
export const STG = [
  { n: "Baby Fluff", at: 0,   w: 84,  s: [PUP,  C1] },
  { n: "Heart Teen", at: 100, w: 116, s: [PUP2, C2] },
  { n: "Sakura Pom", at: 300, w: 160, s: [POM,  C3] },
];

/* คำพูดในบับเบิล แยกตามระดับความอิ่ม */
export const MSG = {
  hungry: ["Tummy rumbling... but you’re doing great!", "Treats come from quests. I believe in you!", "Small steps still count. Go go!", "Hungry, but I’m cheering for you!"],
  ok:     ["One quest at a time. You’ve got this!", "N2 gets closer every day!", "Your future self says thank you!", "Little by little, you’ll get there!"],
  happy:  ["Look how far you’ve come. Keep going!", "I’m so proud of you!", "Full tummy, full of faith in you!", "You’re going to pass N2!"],
};

/* คำพูดของน้องปอมตอนจับเวลา */
export const TIMER_MSG = {
  start: ["Let’s go! I’ll be right here with you!", "Ready? Deep breath… start!", "We’ve got this together!"],
  cheer: ["You’re doing great, keep it up!", "Focus mode on! I’m cheering for you!", "Every minute counts. Go go!", "Look at you studying so hard!", "N2 is getting closer!", "I believe in you!"],
  half:  "Halfway there! You’re amazing!",
  last:  "Last minute! Finish strong!",
  pause: "Take a breath. I’ll wait for you!",
  resume:"Welcome back! Let’s keep going!",
  done:  "Time’s up! You did it! I’m so proud!",
};
