
const petalContainer = document.getElementById("petals");

function createPetal() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const petal = document.createElement("span");
  petal.className = "petal";
  petal.textContent = Math.random() > 0.5 ? "✿" : "❀";

  petal.style.left = Math.random() * 100 + "vw";
  petal.style.fontSize = (12 + Math.random() * 17) + "px";
  petal.style.animationDuration = (7 + Math.random() * 8) + "s";

  petalContainer.appendChild(petal);

  setTimeout(() => petal.remove(), 16000);
}

setInterval(createPetal, 650);

// Hiệu ứng hiện dần khi cuộn trang
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".section").forEach(section => {
  section.style.opacity = "0";
  section.style.transform = "translateY(25px)";
  section.style.transition = "opacity .8s ease, transform .8s ease";
  observer.observe(section);
});

const revealStyle = document.createElement("style");
revealStyle.textContent = `
  .section.visible {
    opacity: 1 !important;
    transform: translateY(0) !important;
  }
`;
document.head.appendChild(revealStyle);

// Nhấn ảnh để xem ảnh lớn
document.querySelectorAll(".memory-grid img").forEach(img => {
  img.addEventListener("click", () => {
    const overlay = document.createElement("div");
    overlay.style.cssText = `
      position:fixed; inset:0; z-index:100;
      background:#15231feF; display:grid;
      place-items:center; padding:25px; cursor:zoom-out;
    `;

    const largeImg = document.createElement("img");
    largeImg.src = img.src;
    largeImg.alt = img.alt;
    largeImg.style.cssText = `
      max-width:90%; max-height:85vh;
      object-fit:contain; border:8px solid #fff8e9;
    `;

    overlay.appendChild(largeImg);
    overlay.addEventListener("click", () => overlay.remove());
    document.body.appendChild(overlay);
  });
});
function playSong(src) {
  const audio = document.getElementById("audio");
  audio.src = src;
  audio.play();
}
// Không tự động phát nhạc
const audio = document.getElementById("audio");
audio.pause();
