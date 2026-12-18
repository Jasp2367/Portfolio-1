// ===== EDIT YOUR CONTENT HERE =====
// Paste your profile URLs between the quotes. Empty ones stay hidden.
const SOCIAL = { Sketchfab: "", GitHub: "", LinkedIn: "" };

const SKILLS = [
  { title: "3D Art", color: "#fb7185", items: ["Blender", "Modelling", "Texturing", "UV mapping", "Lighting", "Rigging", "Animation"] },
  { title: "Game Development", color: "#2dd4bf", items: ["Godot", "2D animation", "Krita"] },
  { title: "AI Development", color: "#a78bfa", items: ["Claude Code", "AI-driven projects"] },
  { title: "Programming", color: "#60a5fa", items: ["Python", "C/C++", "Java", "SQL and Oracle"] },
  { title: "Web", color: "#fbbf24", items: ["HTML", "CSS", "JavaScript"] },
  { title: "Media and Office", color: "#34d399", items: ["DaVinci Resolve", "Photo editing", "Excel", "Word", "PowerPoint"] }
];

// To add a project, copy one block. "link" is optional.
const PROJECTS = [
  { title: "Game-ready 3D models", type: "3D", color: "#fb7185", text: "3D models, mainly firearms, designed for first-person shooter games and published on Sketchfab.", tags: ["Blender", "Texturing", "UV mapping"], link: "" },
  { title: "This portfolio", type: "Web", color: "#2dd4bf", text: "A responsive, animated website with project filtering, built to run on GitHub Pages.", tags: ["HTML", "CSS", "JavaScript"], link: "" },
  { title: "Client web design", type: "Web", color: "#fbbf24", text: "Websites and web interfaces designed for freelance clients on Fiverr.", tags: ["Front end", "Design"], link: "" }
];
// ==================================

const $ = id => document.getElementById(id);
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
document.documentElement.classList.add("js");
$("year").textContent = new Date().getFullYear();

const themeButton = $("theme");
function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const nextTheme = theme === "light" ? "dark" : "light";
  themeButton.setAttribute("aria-label", `Switch to ${nextTheme} mode`);
  try {
    localStorage.setItem("theme", theme);
  } catch (e) {
    // Theme changes still work for this page when storage is unavailable.
  }
}
setTheme(document.documentElement.dataset.theme);
themeButton.onclick = () => setTheme(
  document.documentElement.dataset.theme === "light" ? "dark" : "light"
);

function make(tag, cls, text) {
  const el = document.createElement(tag);
  if (cls) el.className = cls;
  if (text) el.textContent = text;
  return el;
}

function card(title, color, text, tags, link) {
  const el = make("article", "card");
  el.style.setProperty("--accent", color);
  el.append(make("h3", "", title));
  if (text) el.append(make("p", "", text));
  const chips = make("div", "chips");
  tags.forEach(t => chips.append(make("span", "", t)));
  el.append(chips);
  if (link) {
    const a = make("a", "btn", "View project");
    a.href = link; a.target = "_blank"; a.rel = "noopener";
    a.style.marginTop = "18px";
    el.append(a);
  }
  return el;
}

SKILLS.forEach(s => {
  const el = card(s.title, s.color, "", s.items);
  el.classList.add("reveal");
  $("skillGrid").append(el);
});

function showProjects(type) {
  $("projectGrid").replaceChildren(...PROJECTS
    .filter(p => type === "All" || p.type === type)
    .map(p => { const el = card(p.title, p.color, p.text, p.tags, p.link); el.classList.add("pop"); return el; }));
}

["All", ...new Set(PROJECTS.map(p => p.type))].forEach((type, i) => {
  const b = make("button", "btn", type);
  b.setAttribute("aria-pressed", i === 0);
  b.onclick = () => {
    [...$("filters").children].forEach(x => x.setAttribute("aria-pressed", x === b));
    showProjects(type);
  };
  $("filters").append(b);
});
showProjects("All");

Object.entries(SOCIAL).filter(([, url]) => url).forEach(([name, url]) => {
  const a = make("a", "btn", name);
  a.href = url; a.target = "_blank"; a.rel = "noopener";
  $("social").append(a);
});

$("copy").onclick = async e => {
  try {
    await navigator.clipboard.writeText("jaspreet3083@gmail.com");
    e.target.textContent = "Copied!";
  } catch {
    e.target.textContent = "jaspreet3083@gmail.com";
  }
};

// Mobile menu
const links = $("links");
function setMenu(open) {
  links.classList.toggle("open", open);
  $("menu").setAttribute("aria-expanded", open);
}
$("menu").onclick = () => setMenu(!links.classList.contains("open"));
links.onclick = () => setMenu(false);

// Scroll animations
const reveal = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("show"); reveal.unobserve(e.target); }
}), { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => reveal.observe(el));

const spy = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) [...links.children].forEach(a =>
    a.classList.toggle("active", a.hash === "#" + e.target.id));
}), { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll("main section").forEach(s => spy.observe(s));

addEventListener("scroll", () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  $("progress").style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
}, { passive: true });

// Typing effect
const roles = ["Game Developer", "3D Artist", "Python Programmer", "AI Project Builder"];
let r = 0, n = roles[0].length, deleting = true;
function type() {
  const word = roles[r];
  n += deleting ? -1 : 1;
  $("typed").textContent = word.slice(0, n);
  let wait = deleting ? 45 : 90;
  if (!deleting && n === word.length) { deleting = true; wait = 1600; }
  else if (deleting && n === 0) { deleting = false; r = (r + 1) % roles.length; wait = 300; }
  setTimeout(type, wait);
}
if (!calm) setTimeout(type, 1800);
