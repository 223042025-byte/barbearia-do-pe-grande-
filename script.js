const menuToggle = document.querySelector(".menu-toggle");
const menu = document.querySelector(".menu");
const menuLinks = document.querySelectorAll(".menu a");
const contactForm = document.querySelector("#contactForm");
const formStatus = document.querySelector("#formStatus");
const backTop = document.querySelector("#backTop");
const year = document.querySelector("#year");

year.textContent = new Date().getFullYear();

menuToggle.addEventListener("click", () => {
  const opened = menu.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", opened);
});

menuLinks.forEach((link) => {
  link.addEventListener("click", () => {
    menu.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const nome = document.querySelector("#nome").value.trim();
  const email = document.querySelector("#email").value.trim();
  const servico = document.querySelector("#servico").value;

  if (!nome || !email || !servico) {
    formStatus.textContent = "Preencha nome, e-mail e serviço.";
    return;
  }

  formStatus.textContent = `Obrigado, ${nome}! Sua solicitação foi registrada para demonstração.`;
  contactForm.reset();
});

window.addEventListener("scroll", () => {
  backTop.classList.toggle("show", window.scrollY > 500);
});

backTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
