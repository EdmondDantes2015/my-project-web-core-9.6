import '../scss/style.scss';

console.log('It works!')


let swiper;

const toggleBtn = document.querySelector(".toggle");
const hideBtn   = document.querySelector(".hide");
const swiperEl  = document.querySelector(".swiper");

function setExpanded(expanded) {
  swiperEl.classList.toggle("expanded", expanded);
  toggleBtn.style.display = expanded ? "none" : "flex";
  hideBtn.style.display   = expanded ? "flex" : "none";
}

// Инициализация: показываем только кнопку «Показать все»
setExpanded(false);

toggleBtn.addEventListener("click", () => setExpanded(true));
hideBtn.addEventListener("click",   () => setExpanded(false));


function initSwiper() {
  if (window.innerWidth < 768) {
    if (!swiper) {
      swiper = new Swiper(".mySwiper", {
        slidesPerView: "auto",
        spaceBetween: 16,
        pagination: {
          el: ".swiper-pagination",
        },
      });
    }
  } else {
    if (swiper) {
      swiper.destroy(true, true);
      swiper = undefined;
    }
  }
}

initSwiper();
window.addEventListener("resize", initSwiper);