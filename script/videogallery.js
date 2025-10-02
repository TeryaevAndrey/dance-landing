const covers = document.querySelectorAll(".cover");
const videomodal = document.getElementById("video-modal");
const videoPlayer = document.getElementById("video-player");
const closeVidBtn = document.querySelector("#video-modal .modal__close");
const showMoreButton = document.querySelector(".show-more-video");
const initialVidCount = 6;
const loadMoreCount = 6;

let currentCount = initialVidCount;

function showBlocks(count) {
  covers.forEach((cover, index) => {
    if (index < count) {
      cover.classList.add("visible");
    } else {
      cover.classList.remove("visible");
    }
  });
}

showMoreButton.addEventListener("click", () => {
  currentCount += loadMoreCount;
  showBlocks(currentCount);
  if (currentCount >= covers.length) {
    showMoreButton.classList.add("unactive");
  }
});

covers.forEach((cover) => {
  cover.addEventListener("click", () => {
    const videoUrl = cover.getAttribute("data-video");
    videoPlayer.querySelector("source").src = videoUrl;
    videoPlayer.load();
    videomodal.style.display = "flex";
  });
});

closeVidBtn.addEventListener("click", () => {
  videomodal.style.display = "none";
  videoPlayer.pause();
  videoPlayer.querySelector("source").src = "";
});

videomodal.addEventListener("click", (e) => {
  if (e.target === modal) {
    videomodal.style.display = "none";
    videoPlayer.pause();
    videoPlayer.querySelector("source").src = "";
  }
});

showBlocks(currentCount);
