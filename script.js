// ===== 팝업 내용: 여기 글만 바꾸면 돼요 =====
const modalContent = {
  hobby: {
    title: "🎨 취미",
    text: "다이어리 꾸미기, 사진 찍기를 좋아해요.\n주말에는 새로운 카페를 찾아다녀요.",
  },
  personality: {
    title: "🙂 성격",
    text: "차분하고 꼼꼼한 편이에요.\n계획을 세우고 끝까지 책임지는 걸 중요하게 생각해요.",
  },
  skills: {
    title: "🛠 기술",
    text: "HTML · CSS · JavaScript\nReact · Git / GitHub",
  },
};

// ===== 팝업 열기 / 닫기 =====
const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modal-title");
const modalText = document.getElementById("modal-text");

document.querySelectorAll("[data-modal]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const item = modalContent[btn.dataset.modal];
    modalTitle.textContent = item.title;
    modalText.textContent = item.text;
    modal.classList.add("open");
  });
});

function closeModal() {
  modal.classList.remove("open");
}
document.getElementById("modal-close").addEventListener("click", closeModal);
modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

// ===== 스크롤하면 섹션이 부드럽게 나타나는 효과 =====
const sections = document.querySelectorAll(".section");
sections.forEach((s) => s.classList.add("reveal"));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

sections.forEach((s) => observer.observe(s));
