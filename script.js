// ===== 모바일 메뉴 열기/닫기 =====
const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector(".nav");
if (menuBtn) {
  menuBtn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
    menuBtn.textContent = open ? "✕" : "☰";
  });
}

// ===== 스크롤하면 부드럽게 나타나는 효과 =====
const targets = document.querySelectorAll(".reveal");
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add("show");
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });
targets.forEach((t) => io.observe(t));

// ===== 푸터 연도 자동 표시 =====
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
