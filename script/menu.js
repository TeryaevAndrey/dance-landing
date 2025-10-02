document.addEventListener("DOMContentLoaded", () => {
  const burger = document.querySelector(".header-burger");
  const menu = document.querySelector(".menu");

  burger.addEventListener("click", () => {
    burger.classList.toggle("active");
    menu.classList.toggle("active");
    document.body.classList.toggle("active");
  });

  menu.addEventListener("click", (e) => {
    if (e.target.closest("a") || e.target.closest("button.popup")) {
      burger.classList.remove("active");
      menu.classList.remove("active");
      document.body.classList.remove("active");
    }
  });
});
