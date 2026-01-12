document.addEventListener("DOMContentLoaded", function () {
  const slides = document.querySelectorAll(".news-box-all .news-box1, .news-box-all .news-box2");
  let currentIndex = 0;
  const slideWidth = 1100;

  slides.forEach((slide, i) => {
    slide.style.left = `${i * slideWidth}px`;
  });

  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.style.transition = "all 0.6s ease";
      slide.style.left = `${(i - index) * slideWidth}px`;
    });

    document.querySelectorAll(".news-inner-btn a").forEach(btn => btn.classList.remove("bold"));
    document.querySelector(`.news-inner-btn .n-btn-0${index+1}`).classList.add("bold");
  }

  document.querySelectorAll(".n-btn-right").forEach(btn => {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      currentIndex = (currentIndex + 1) % slides.length;
      showSlide(currentIndex);
    });
  });

  document.querySelectorAll(".n-btn-left").forEach(btn => {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      currentIndex = (currentIndex - 1 + slides.length) % slides.length;
      showSlide(currentIndex);
    });
  });

  document.querySelector(".news-inner-btn .n-btn-01").addEventListener("click", function(e){
    e.preventDefault();
    currentIndex = 0;
    showSlide(currentIndex);
  });

  document.querySelector(".news-inner-btn .n-btn-02").addEventListener("click", function(e){
    e.preventDefault();
    currentIndex = 1;
    showSlide(currentIndex);
  });

  showSlide(currentIndex);
});