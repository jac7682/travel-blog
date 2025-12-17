const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMsg");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (formMessage) {
      formMessage.style.display = "inline-block";
      formMessage.textContent = "Your message has been sent. Thank you, & safe travels!";
      setTimeout(() => {
        formMessage.style.display = "none";
      }, 5000);
    }

    contactForm.reset();
  });
}

const themeBtn = document.getElementById("themeBtn");
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") document.body.classList.add("dark");

if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    localStorage.setItem(
      "theme",
      document.body.classList.contains("dark") ? "dark" : "light"
    );
  });
}

const modal = document.getElementById("imgModal");
const modalImg = document.getElementById("imgModalPhoto");
const modalCaption = document.getElementById("imgModalCaption");
document.addEventListener("click", (event) => {
    const img = event.target.closest("[data-modal='img']");
    if (!img) return; 

    if (modal && modalImg){
        modal.classList.add("open");
        modalImg.src = img.getAttribute("src");
        modalImg.alt = img.getAttribute("alt") || "Travel photo";

        const cap = img.getAttribute("data-caption") || "";
        if (modalCaption) modalCaption.textContent = cap;
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeModal ();
});

function closeModal() {
    if (!modal) return;
    modal.classList.remove("open");
    if (modalImg) modalImg.src = "";
}

if (modal) {
    modal.addEventListener("click", (event) => {
        if (event.target.id  === "imgModal" || event.target.dataset.close === "true") closeModal ();
    });
}

const toTop = document.getElementById("toTop");
window.addEventListener("scroll", () => {
  if (!toTop) return;
  toTop.style.display = window.scrollY > 600 ? "inline-block" : "none";
});

if (toTop) {
  toTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}  
