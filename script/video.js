const video = document.getElementById("myVideo");
const playBtn = document.getElementById("playBtn");
const pauseBtn = document.getElementById("pauseBtn");
const wrapper = playBtn.parentElement;

function showPlayBtn() {
  playBtn.classList.remove("hidden");
  pauseBtn.classList.add("hidden");
}

function hidePlayBtn() {
  playBtn.classList.add("hidden");
  pauseBtn.classList.add("hidden");
}

function showPauseBtn() {
  if (!video.paused) {
    pauseBtn.classList.remove("hidden");
  }
}

function hidePauseBtn() {
  pauseBtn.classList.add("hidden");
}

playBtn.addEventListener("click", function (event) {
  event.stopPropagation();
  video.play();
});

pauseBtn.addEventListener("click", function (event) {
  event.stopPropagation();
  video.pause();
});

video.addEventListener("click", function () {
  if (video.paused) {
    video.play();
  } else {
    video.pause();
  }
});

video.addEventListener("play", hidePlayBtn);
video.addEventListener("pause", showPlayBtn);

wrapper.addEventListener("mouseenter", showPauseBtn);
wrapper.addEventListener("mouseleave", hidePauseBtn);

if (video.paused) {
  showPlayBtn();
} else {
  hidePlayBtn();
}
