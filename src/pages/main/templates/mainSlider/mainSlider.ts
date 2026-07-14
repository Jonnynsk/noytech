import Swiper from "swiper";
import { Navigation, Autoplay } from "swiper/modules";

const progressCircle = document.querySelector<HTMLElement>(
  ".js-swiper__buttonNextProgress svg",
);

export function initMainSlider() {
  const swiper = new Swiper(".js-mainSwiper", {
    loop: true,
    speed: 700,
    autoplay: {
      delay: 10000,
    },
    navigation: {
      nextEl: ".js-swiper__buttonNext",
      prevEl: ".js-swiper__buttonPrev",
    },
    modules: [Navigation, Autoplay],
    on: {
      autoplayTimeLeft(_s, _time, progress) {
        if (progressCircle) {
          progressCircle.style.backgroundImage = `conic-gradient(#00aeef, #a7c796 ${(1 - progress) * 360}deg, #fff 0)`;
        }
      },
    },
  });

  return swiper;
}
