// About tabs switching
const tabs = document.querySelectorAll(".tab");
const boxes = document.querySelectorAll(".content-box");

tabs.forEach(function (tab) {
  tab.addEventListener("click", function () {
    for (let i = 0; i < tabs.length; i++) {
      tabs[i].classList.remove("active");
    }
    for (let i = 0; i < boxes.length; i++) {
      boxes[i].classList.remove("show");
    }

    tab.classList.add("active");
    const box = document.getElementById(tab.dataset.tab);
    if (box) {
      box.classList.add("show");
    }
  });
});

// See More / Show Less button for extra project
const seeMoreBtn = document.getElementById("seeMoreBtn");
const extraProjects = document.querySelectorAll(".extra-project");

if (seeMoreBtn) {
  extraProjects.forEach(function (item) {
    item.style.display = "none";
  });

  seeMoreBtn.addEventListener("click", function () {
    const showingMore = seeMoreBtn.textContent === "Show Less";

    extraProjects.forEach(function (item) {
      item.style.display = showingMore ? "none" : "block";
    });

    seeMoreBtn.textContent = showingMore ? "See More" : "Show Less";
  });
}

// Send contact form details to WhatsApp
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const nameInput = contactForm.querySelector('input[name="name"]');
    const emailInput = contactForm.querySelector('input[name="email"]');
    const messageInput = contactForm.querySelector('textarea[name="message"]');

    const name = nameInput ? nameInput.value.trim() : "";
    const email = emailInput ? emailInput.value.trim() : "";
    const message = messageInput ? messageInput.value.trim() : "";

    const phone = "923161877003";
    const msgText = "Name: " + name + "\nEmail: " + email + "\nMessage: " + message;
    const url = "https://wa.me/" + phone + "?text=" + encodeURIComponent(msgText);

    window.open(url, "_blank", "noopener,noreferrer");
    contactForm.reset();
  });
}