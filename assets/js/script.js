// ===== Mithila Tech Gyan - Main JS =====

document.addEventListener("DOMContentLoaded", function () {

  // Navbar active link highlight
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".navbar ul li a").forEach(function (link) {
    const href = link.getAttribute("href");
    if (href === currentPage) {
      link.classList.add("active");
    }
  });

  // Contact form validation
  const contactForm = document.querySelector(".contact-form");
  if (contactForm) {
    const sendBtn = contactForm.querySelector("button");
    if (sendBtn) {
      sendBtn.addEventListener("click", function (e) {
        e.preventDefault();
        const inputs = contactForm.querySelectorAll("input, textarea");
        let valid = true;
        inputs.forEach(function (inp) {
          if (inp.hasAttribute("required") && inp.value.trim() === "") {
            valid = false;
            inp.style.border = "2px solid red";
          } else {
            inp.style.border = "1px solid #ddd";
          }
        });
        if (valid) {
          alert("धन्यवाद! तपाईंको सन्देश सफलतापूर्वक पठाइयो। हामी छिट्टै सम्पर्क गर्नेछौं।");
          contactForm.reset();
        } else {
          alert("कृपया आवश्यक फिल्डहरू भर्नुहोस्।");
        }
      });
    }
  }

  // Floating WhatsApp button
  const waBtn = document.createElement("a");
  waBtn.href = "https://wa.me/9779854050551";
  waBtn.target = "_blank";
  waBtn.innerHTML = "💬";
  waBtn.style.position = "fixed";
  waBtn.style.bottom = "25px";
  waBtn.style.right = "25px";
  waBtn.style.background = "#25b34b";
  waBtn.style.color = "#fff";
  waBtn.style.width = "55px";
  waBtn.style.height = "55px";
  waBtn.style.borderRadius = "50%";
  waBtn.style.display = "flex";
  waBtn.style.alignItems = "center";
  waBtn.style.justifyContent = "center";
  waBtn.style.fontSize = "26px";
  waBtn.style.boxShadow = "0 4px 12px rgba(0,0,0,0.3)";
  waBtn.style.zIndex = 999;
  waBtn.style.textDecoration = "none";
  document.body.appendChild(waBtn);

});

// ===== Certificate Lightbox =====
document.addEventListener("DOMContentLoaded", function () {
  const certImgs = document.querySelectorAll(".achieve-card .cert-img img");
  certImgs.forEach(function (img) {
    img.addEventListener("click", function () {
      const overlay = document.createElement("div");
      overlay.style.cssText = "position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.85);display:flex;align-items:center;justify-content:center;z-index:9999;cursor:zoom-out;";
      const fullImg = document.createElement("img");
      fullImg.src = img.src;
      fullImg.style.cssText = "max-width:90%;max-height:90%;border-radius:8px;";
      overlay.appendChild(fullImg);
      document.body.appendChild(overlay);
      overlay.addEventListener("click", function () { overlay.remove(); });
    });
  });
});

// ===== Certificate Lightbox =====
document.addEventListener("DOMContentLoaded", function () {
  const certImgs = document.querySelectorAll(".achieve-card .cert-img img");
  certImgs.forEach(function (img) {
    img.addEventListener("click", function () {
      const overlay = document.createElement("div");
      overlay.style.cssText = "position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.85);display:flex;align-items:center;justify-content:center;z-index:9999;cursor:zoom-out;";
      const fullImg = document.createElement("img");
      fullImg.src = img.src;
      fullImg.style.cssText = "max-width:90%;max-height:90%;border-radius:8px;";
      overlay.appendChild(fullImg);
      document.body.appendChild(overlay);
      overlay.addEventListener("click", function () { overlay.remove(); });
    });
  });
});
