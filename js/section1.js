document.addEventListener("DOMContentLoaded", function () {
  const slides = document.querySelectorAll(".changeSlider .change-slide1, .changeSlider .change-slide2"); 
  let currentIndex = 0;
  const slideWidth = 1350; 

  slides.forEach((slide, i) => {
    slide.style.left = `${i * slideWidth}px`;
  });

  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.style.transition = "all 0.6s ease"; 
      slide.style.left = `${(i - index) * slideWidth}px`;
    });
  }

  document.querySelectorAll(".sideBtn.right").forEach(btn => {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      currentIndex = (currentIndex + 1) % slides.length;
      showSlide(currentIndex);
    });
  });

  document.querySelectorAll(".sideBtn.left").forEach(btn => {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      currentIndex = (currentIndex - 1 + slides.length) % slides.length;
      showSlide(currentIndex);
    });
  });
});
