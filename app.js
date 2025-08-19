// ナビゲーションの開閉
const navList = document.querySelector(".nav-list");
const toggle = document.querySelector(".nav-toggle");
if (navList && toggle) {
  toggle.addEventListener("click", () => {
    const open = navList.style.display === "block";
    navList.style.display = open ? "none" : "block";
    toggle.setAttribute("aria-expanded", String(!open));
  });
}

// スムーススクロール
for (const a of document.querySelectorAll('a[href^="#"]')) {
  a.addEventListener("click", (e) => {
    const id = a.getAttribute("href");
    if (!id || id === "#") return;
    const el = document.querySelector(id);
    if (el) {
      e.preventDefault();
      const y = el.getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  });
}

// Intersection Observerでフェードイン
const io = new IntersectionObserver(
  (entries) => {
    for (const ent of entries) {
      if (ent.isIntersecting) {
        ent.target.classList.add("in");
        io.unobserve(ent.target);
      }
    }
  },
  { threshold: 0.18 }
);
for (const el of document.querySelectorAll(".reveal")) io.observe(el);

// 追従CTAの表示制御（ヒーローが見えている間は隠す）
const sticky = document.querySelector(".sticky-cta");
const hero = document.querySelector(".hero");
if (sticky && hero) {
  const i2 = new IntersectionObserver(
    (entries) => {
      sticky.style.opacity = entries[0].isIntersecting ? "0" : "1";
      sticky.style.pointerEvents = entries[0].isIntersecting ? "none" : "auto";
    },
    { threshold: 0.3 }
  );
  i2.observe(hero);
}

// クリック計測（必要に応じてGAへ置換）
function track(event) {
  const id = event.currentTarget.getAttribute("data-cta") || "unknown";
  console.log("[CTA]", id, new Date().toISOString());
}
for (const cta of document.querySelectorAll(".line-cta")) {
  cta.addEventListener("click", track);
}

// LINEアプリ起動補助（モバイル）
(function ensureLineScheme() {
  const isMobile = /iPhone|Android.+Mobile/.test(navigator.userAgent);
  if (!isMobile) return;
  for (const a of document.querySelectorAll("a.line-cta")) {
    const lineId = "@yourlineid"; // ←実際のIDに変更
    a.href = `https://line.me/R/ti/p/${lineId}`;
  }
})();
