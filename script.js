// ===== 스크롤하면 섹션이 부드럽게 나타나는 효과 =====
const sections = document.querySelectorAll(".section");
sections.forEach((s) => s.classList.add("reveal"));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

sections.forEach((s) => revealObserver.observe(s));

// ===== 지금 보고 있는 섹션의 메뉴에 색 표시 =====
const navLinks = document.querySelectorAll(".nav a");

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navLinks.forEach((a) => {
        a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id);
      });
    }
  });
}, { rootMargin: "-45% 0px -50% 0px" });

document.querySelectorAll("section[id]").forEach((s) => navObserver.observe(s));
