const root = document.documentElement;
const hero = document.querySelector(".hero");

window.addEventListener("pointermove", (event) => {
  const x = (event.clientX / window.innerWidth) * 100;
  const y = (event.clientY / window.innerHeight) * 100;

  root.style.setProperty("--pointer-x", `${x}%`);
  root.style.setProperty("--pointer-y", `${y}%`);

  if (!hero) return;

  const offsetX = (x - 50) / 16;
  const offsetY = (y - 50) / 12;
  hero.style.transform = `translate3d(${offsetX}px, ${offsetY}px, 0)`;
});

window.addEventListener("pointerleave", () => {
  root.style.setProperty("--pointer-x", "50%");
  root.style.setProperty("--pointer-y", "50%");

  if (hero) {
    hero.style.transform = "translate3d(0, 0, 0)";
  }
});
