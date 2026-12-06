/* แถบเมนูล่าง: สลับหน้า Today / Pup / Settings */
export function initNav() {
  const btns = document.querySelectorAll("nav button");
  btns.forEach(b => b.onclick = () => {
    btns.forEach(x => x.classList.toggle("on", x == b));
    document.querySelectorAll(".pg").forEach(p => p.classList.toggle("on", p.id == "p-" + b.dataset.p));
    window.scrollTo(0, 0);
  });
}
