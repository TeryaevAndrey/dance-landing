document.addEventListener("DOMContentLoaded", () => {
  const popup = document.getElementById("popup");
  const openPopupBtn = document.querySelectorAll("button.popup");
  const closePopupBtn = document.querySelector(".close-popup");
  function openPopup() {
    popup.classList.add("active");
    document.body.style.overflow = "hidden";
  }

  function closePopup() {
    popup.classList.remove("active");
    document.body.style.overflow = "";
    resetFormErrors();
  }

  function resetFormErrors() {
    const errorsContainer = document.getElementById("formErrors");
    document.getElementById("callbackForm").reset();
    errorsContainer.innerHTML = "";
    errorsContainer.classList.add("empty");
  }

  openPopupBtn.forEach((btn) => {
    btn.addEventListener("click", openPopup);
  });

  closePopupBtn.addEventListener("click", closePopup);

  popup.addEventListener("click", (e) => {
    if (e.target === popup) {
      closePopup();
    }
  });

  document
    .getElementById("callbackForm")
    .addEventListener("submit", function (e) {
      e.preventDefault();

      const nameInput = document.getElementById("username");
      const phoneInput = document.getElementById("phone");
      const policyInput = document.getElementById("policy");
      const errorsContainer = document.getElementById("formErrors");

      errorsContainer.innerHTML = "";

      let error = "";

      const nameValue = nameInput.value.trim();
      if (!nameValue) {
        error = "Не заполнено поле *Ваше имя";
      } else if (!/^[A-Za-zА-Яа-яЁё\s\-]+$/.test(nameValue)) {
        error = "Имя должно содержать только буквы";
      }

      if (!error) {
        const phoneValue = phoneInput.value.trim();
        const phonePattern = /^[\d\s\-\+\(\)]+$/;
        if (!phoneValue) {
          error = "Не заполнено поле *Телефон";
        } else if (!phonePattern.test(phoneValue)) {
          error = "Введите корректный номер телефона";
        }
      }

      if (!error && !policyInput.checked) {
        error = "Необходимо согласие на обработку персональных данных";
      }

      if (error) {
        errorsContainer.innerHTML = `<div>${error}</div>`;
        errorsContainer.classList.remove("empty");
      } else {
        errorsContainer.innerHTML = "";
        errorsContainer.classList.add("empty");
        const formData = new FormData(this);

        fetch("sendmail.php", {
          method: "POST",
          body: formData,
        })
          .then((response) => response.json())
          .then((data) => {
            if (data.success) {
              window.location.href = "success.html";
            } else {
              errorsContainer.innerHTML = `<div>${
                data.message || "Ошибка отправки. Попробуйте позже."
              }</div>`;
              errorsContainer.classList.remove("empty");
            }
          })
          .catch((error) => {
            errorsContainer.innerHTML = `<div>Ошибка отправки. Попробуйте позже.</div>`;
            errorsContainer.classList.remove("empty");
          });
      }
    });
});
