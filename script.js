// 点击翻转礼物
document.querySelectorAll(".gift").forEach((gift) => {
  gift.addEventListener("click", () => {
    if (gift.classList.contains("no-flip") || gift.classList.contains("hide")) return;
    gift.classList.toggle("open");
  });
});

// 占位图，方便本地预览时没有图片也能看到布局
const placeholders = {
  tree:
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='420' height='560'%3E%3Cdefs%3E%3ClinearGradient id='a' x1='50%25' x2='50%25' y1='0%25' y2='100%25'%3E%3Cstop stop-color='%2327ae60' offset='0%25'/%3E%3Cstop stop-color='%230c3d2b' offset='100%25'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='420' height='560' fill='%230c1b2b'/%3E%3Cpolygon points='210,40 340,260 80,260' fill='url(%23a)'/%3E%3Cpolygon points='210,140 360,360 60,360' fill='url(%23a)' opacity='0.9'/%3E%3Cpolygon points='210,240 380,460 40,460' fill='url(%23a)' opacity='0.8'/%3E%3Crect x='180' y='460' width='60' height='80' rx='6' fill='%236d4c41'/%3E%3Ctext x='50%25' y='525' fill='%23f5f7fa' font-size='18' font-family='PingFang SC, Microsoft YaHei, sans-serif' text-anchor='middle'%3E上传 tree.png%3C/text%3E%3C/svg%3E",
  gift:
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Crect width='220' height='220' rx='16' fill='%23d5435b'/%3E%3Crect x='96' width='28' height='220' fill='%23f9d66d'/%3E%3Crect y='96' width='220' height='28' fill='%23f9d66d'/%3E%3Ctext x='50%25' y='54%25' fill='%23fff' font-size='14' font-family='PingFang SC, Microsoft YaHei, sans-serif' text-anchor='middle'%3E上传礼物图%3C/text%3E%3C/svg%3E",
};

document.querySelectorAll("img[data-placeholder]").forEach((img) => {
  img.addEventListener("error", () => {
    const key = img.dataset.placeholder;
    img.src = placeholders[key] || placeholders.gift;
  });
});

// 可选的入场提示：改成 true 开启
const SHOW_GREETING = false;
if (SHOW_GREETING) {
  alert("🎄 这些礼物在被打开前，已经等了很久。");
}

// 简单飘雪效果（全局）
(function snow() {
  const canvas = document.getElementById("snow-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let width = 0;
  let height = 0;
  let flakes = [];

  const init = () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    const count = Math.min(180, Math.floor(width * height / 12000));
    flakes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1.5 + Math.random() * 2,
      speedY: 0.5 + Math.random() * 1.5,
      speedX: -0.5 + Math.random(),
      alpha: 0.4 + Math.random() * 0.6,
    }));
  };

  const tick = () => {
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = "#ffffff";
    flakes.forEach((f) => {
      ctx.globalAlpha = f.alpha;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
      f.y += f.speedY;
      f.x += f.speedX;
      if (f.y > height) f.y = -5;
      if (f.x > width) f.x = -5;
      if (f.x < -5) f.x = width + 5;
    });
    requestAnimationFrame(tick);
  };

  window.addEventListener("resize", init);
  init();
  tick();
})();

// 背景音乐自动播放（若被浏览器拦截，则首次点击时播放）
(function initBgm() {
  const bgm = document.getElementById("bgm");
  if (!bgm) return;
  bgm.volume = 0.6;
  const tryPlay = () => {
    const p = bgm.play();
    if (p && typeof p.catch === "function") {
      p.catch(() => {});
    }
  };
  tryPlay();
  const onFirstInteract = () => {
    tryPlay();
    document.removeEventListener("click", onFirstInteract);
    document.removeEventListener("touchstart", onFirstInteract);
  };
  document.addEventListener("click", onFirstInteract);
  document.addEventListener("touchstart", onFirstInteract);
})();
