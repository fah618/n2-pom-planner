import { $ } from "./utils/dom.js";
import { px } from "./utils/pixel.js";
import { PUP, C1 } from "./data/sprites.js";
import { initNav } from "./components/nav.js";
import { renderToday, initToday } from "./pages/today.js";
import { renderPet, initPet } from "./pages/pet.js";
import { renderSettings, renderAccount, initSettings } from "./pages/settings.js";
import { initTimer } from "./components/timer.js";
import { initSync } from "./data/sync.js";
import { initLogin, gate } from "./pages/login.js";

function render() {
  renderToday();
  renderSettings();
  renderPet();
}

/* มาสคอตมุมซ้ายบน (ตัวเดียวกับ favicon) */
$("logo").innerHTML = px(PUP, C1, 66);

initNav();
initTimer();
initLogin();
initToday(render);
initPet(render);
initSettings(render);
render();
renderAccount(null, "");
initSync({
  onRemoteChange: render,
  onAuthChange: (user, msg) => { gate(user, msg); renderAccount(user, msg); },
});
