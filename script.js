// Tambahkan atau ubah data project di array ini saat ada karya baru.
const projects = [
  {
    label: "Active Project",
    title: "KOGRAPAY",
    description: "Demo payment project yang dikembangkan sebagai bagian dari ekosistem KOGRAPH.",
    link: "https://github.com/Fizxxc/demo-payment-kograpay.git",
    cta: "Lihat Repository"
  },
  {
    label: "Development Plan",
    title: "Client Website",
    description: "Layanan pembuatan website profesional untuk profil bisnis, personal brand, komunitas, dan landing page.",
    link: "#contact",
    cta: "Konsultasi Project"
  },
  {
    label: "Portfolio Space",
    title: "Digital System",
    description: "Ruang portofolio untuk tools, bot, dashboard, atau sistem digital lain yang akan dikembangkan berikutnya.",
    link: "#contact",
    cta: "Diskusi Kebutuhan"
  }
];

const projectGrid = document.querySelector("#projectGrid");
const year = document.querySelector("#year");
const menuToggle = document.querySelector("#menuToggle");
const navMenu = document.querySelector("#navMenu");
const cursorGlow = document.querySelector("#cursorGlow");

year.textContent = new Date().getFullYear();

projectGrid.innerHTML = projects.map((project) => `
  <article class="project-card reveal">
    <div>
      <span>${project.label}</span>
      <h3>${project.title}</h3>
      <p>${project.description}</p>
    </div>
    <a href="${project.link}" target="${project.link.startsWith('http') ? '_blank' : '_self'}" rel="noopener">${project.cta} →</a>
  </article>
`).join("");

menuToggle.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("open");
  menuToggle.classList.toggle("active", isOpen);
  menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
});

navMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
    menuToggle.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

window.addEventListener("pointermove", (event) => {
  if (!cursorGlow || window.matchMedia("(pointer: coarse)").matches) return;
  cursorGlow.style.left = `${event.clientX}px`;
  cursorGlow.style.top = `${event.clientY}px`;
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
