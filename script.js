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

// ===== 영상 · 이미지 자동 불러오기 =====
// media 폴더에 정해진 이름의 파일이 있으면 보여주고, 없으면 그 칸을 숨겨요.
const IMG_EXT = ["jpg", "png", "gif", "webp", "jpeg"];
const VIDEO_EXT = ["mp4", "webm"];

function findImage(base, done) {
  let i = 0;
  const tryNext = () => {
    if (i >= IMG_EXT.length) return done(null);
    const src = `${base}.${IMG_EXT[i++]}`;
    const img = new Image();
    img.onload = () => done(src);
    img.onerror = tryNext;
    img.src = src;
  };
  tryNext();
}

function findVideo(base, done) {
  let i = 0;
  const tryNext = () => {
    if (i >= VIDEO_EXT.length) return done(null);
    const src = `${base}.${VIDEO_EXT[i++]}`;
    const v = document.createElement("video");
    v.preload = "metadata";
    v.onloadedmetadata = () => done(src);
    v.onerror = tryNext;
    v.src = src;
  };
  tryNext();
}

// 갤러리의 이미지 칸
document.querySelectorAll("figure[data-img]").forEach((fig) => {
  findImage(fig.dataset.img, (src) => {
    if (!src) return;
    const img = document.createElement("img");
    img.src = src;
    img.alt = fig.querySelector("figcaption")?.textContent || "";
    img.loading = "lazy";
    img.addEventListener("click", () => openLightbox(src, img.alt));
    fig.prepend(img);
    fig.classList.add("loaded");
  });
});

// 갤러리의 영상 칸 (data-youtube="영상ID" 를 쓰면 유튜브로도 넣을 수 있어요)
document.querySelectorAll("figure[data-video], figure[data-youtube]").forEach((fig) => {
  if (fig.dataset.youtube) {
    const frame = document.createElement("iframe");
    frame.src = `https://www.youtube.com/embed/${fig.dataset.youtube}`;
    frame.allow = "accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture";
    frame.allowFullscreen = true;
    fig.prepend(frame);
    fig.classList.add("loaded", "yt");
    return;
  }
  findVideo(fig.dataset.video, (src) => {
    if (!src) return;
    const v = document.createElement("video");
    Object.assign(v, { src, controls: true, muted: true, loop: true, autoplay: true, playsInline: true });
    v.setAttribute("muted", "");
    fig.prepend(v);
    fig.classList.add("loaded");
  });
});

// 홈 카드 표지 (cover 이미지 → 없으면 screen 이미지 → 없으면 기본 무늬)
document.querySelectorAll(".cover[data-img]").forEach((cover) => {
  const apply = (src) => {
    if (!src) return false;
    const img = document.createElement("img");
    img.src = src;
    img.alt = "";
    cover.prepend(img);
    cover.classList.add("has-img");
    return true;
  };
  findImage(cover.dataset.img, (src) => {
    if (apply(src) || !cover.dataset.fallback) return;
    findImage(cover.dataset.fallback, apply);
  });
});

// ===== 이미지 크게 보기 =====
const lb = document.createElement("div");
lb.className = "lightbox";
lb.innerHTML = '<img alt="" /><p></p>';
document.body.appendChild(lb);
function openLightbox(src, cap) {
  lb.querySelector("img").src = src;
  lb.querySelector("p").textContent = cap;
  lb.classList.add("open");
}
lb.addEventListener("click", () => lb.classList.remove("open"));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") lb.classList.remove("open"); });

// ===== 스크롤하면 부드럽게 나타나는 효과 =====
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add("show");
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });
document.querySelectorAll(".reveal").forEach((t) => io.observe(t));

// ===== 푸터 연도 자동 표시 =====
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
