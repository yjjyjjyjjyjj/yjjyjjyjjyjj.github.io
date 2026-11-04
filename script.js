const menu = document.getElementById("mobile-menu");
const menuButton = document.querySelector(".nav-toggle");
const mobileLinks = document.querySelector(".mobile-links");
const desktopLinks = [...document.querySelectorAll(".nav-links a:not([hidden])")];

desktopLinks.forEach((link) => mobileLinks.append(link.cloneNode(true)));

function closeMenu() {
  menu.close();
}

menuButton.addEventListener("click", () => {
  menu.showModal();
  document.body.classList.add("nav-open");
  menuButton.setAttribute("aria-expanded", "true");
});

document.querySelector(".menu-close").addEventListener("click", closeMenu);
menu.addEventListener("close", () => {
  document.body.classList.remove("nav-open");
  menuButton.setAttribute("aria-expanded", "false");
});

mobileLinks.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (!link) return;
  event.preventDefault();
  const target = document.querySelector(link.hash);
  closeMenu();
  document.body.classList.remove("nav-open");
  requestAnimationFrame(() => {
    history.pushState(null, "", link.hash);
    target.scrollIntoView({ behavior: "instant", block: "start" });
    target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
    target.addEventListener("blur", () => target.removeAttribute("tabindex"), { once: true });
  });
});

window.matchMedia("(min-width: 901px)").addEventListener("change", (event) => {
  if (event.matches && menu.open) closeMenu();
});

const sections = [...document.querySelectorAll("main > section:not([hidden])")];
const allLinks = [...desktopLinks, ...mobileLinks.querySelectorAll("a")];
let scrollPending = false;

function updateActiveSection() {
  const headerHeight = document.querySelector(".topbar").offsetHeight;
  let current = sections[0];
  for (const section of sections) {
    if (section.getBoundingClientRect().top <= headerHeight + 100) current = section;
  }
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8) {
    current = sections[sections.length - 1];
  }
  allLinks.forEach((link) => {
    if (link.hash === `#${current.id}`) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
  scrollPending = false;
}

window.addEventListener("scroll", () => {
  if (!scrollPending) {
    scrollPending = true;
    requestAnimationFrame(updateActiveSection);
  }
}, { passive: true });
window.addEventListener("resize", updateActiveSection);
window.addEventListener("load", () => requestAnimationFrame(updateActiveSection));
window.addEventListener("hashchange", () => requestAnimationFrame(updateActiveSection));
updateActiveSection();
