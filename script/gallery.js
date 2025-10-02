const images = document.querySelectorAll(".img-wrap img");
const btn = document.querySelector(".show-more-btn");
const initialCount = 15;
const batchSize = 6;
const modal = document.getElementById("imgModal");
const modalImg = modal.querySelector(".modal__img");
const closeBtn = modal.querySelector(".modal__close");
const overlay = modal.querySelector(".modal__overlay");
const galleryImgs = document.querySelectorAll(".img-wrap img");

let shown = 0;
let touchStartX = null;

function showBatch(count) {
  for (let i = shown; i < shown + count && i < images.length; i++) {
    images[i].classList.add("visible");
  }
  shown += count;
  if (shown >= images.length) {
    btn.classList.add("unactive");
  }
}

function closeModal() {
  modal.classList.remove("active");
  modalImg.src = "";
  document.body.style.overflow = "";
}

btn.addEventListener("click", function () {
  showBatch(batchSize);
});

closeBtn.addEventListener("click", closeModal);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

galleryImgs.forEach((img) => {
  img.addEventListener("click", () => {
    modal.classList.add("active");
    modalImg.src = img.src;
    modalImg.alt = img.alt;
    document.body.style.overflow = "hidden";
  });
});

modalImg.addEventListener("touchstart", function (e) {
  touchStartY = e.changedTouches[0].screenY;
});

modalImg.addEventListener("touchend", function (e) {
  if (touchStartY === null) return;
  let touchEndY = e.changedTouches[0].screenY;
  if (Math.abs(touchEndY - touchStartY) > 50) {
    closeModal();
  }
  touchStartX = null;
});

showBatch(initialCount);
