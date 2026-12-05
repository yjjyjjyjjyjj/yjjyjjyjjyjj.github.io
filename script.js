// Header line map: mark the section in view as the current station,
// and the ones above it as passed.
const stops = [...document.querySelectorAll(".route li")];
const sections = stops.map((li) => document.querySelector(li.querySelector("a").hash));
let pending = false;

function updateRoute() {
  pending = false;
  let current = 0;
  sections.forEach((section, i) => {
    if (section.getBoundingClientRect().top <= window.innerHeight * 0.4) current = i;
  });
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
    current = sections.length - 1;
  }
  stops.forEach((li, i) => {
    li.classList.toggle("passed", i < current);
    li.classList.toggle("current", i === current);
    const link = li.querySelector("a");
    if (i === current) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}

window.addEventListener("scroll", () => {
  if (!pending) {
    pending = true;
    requestAnimationFrame(updateRoute);
  }
}, { passive: true });
window.addEventListener("resize", updateRoute);
window.addEventListener("hashchange", () => requestAnimationFrame(updateRoute));
updateRoute();
