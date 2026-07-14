import Swiper from "swiper";
import { Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const progressCircle = document.querySelector<HTMLElement>(
  ".js-mainClients__buttonNextProgress svg",
);
const controls = document.querySelector<HTMLElement>(
  ".js-mainClients__controls",
);

export const initMainClients = () => {
  return new Swiper(".mainClients__slider", {
    modules: [Navigation, Autoplay],
    slidesPerView: 4,
    loop: true,
    speed: 700,
    allowTouchMove: false,
    watchOverflow: true,
    autoplay: {
      delay: 10000,
    },
    navigation: {
      nextEl: ".mainClients__buttonNext",
      prevEl: ".mainClients__buttonPrev",
    },
    breakpoints: {
      1430: {
        slidesPerView: 4,
      },
      1024: {
        slidesPerView: 3,
      },
      768: {
        slidesPerView: 2,
      },
      565: {
        slidesPerView: 1,
      },
      375: {
        slidesPerView: 1,
      },
      320: {
        slidesPerView: 1,
      },
    },

    on: {
      init(this: Swiper) {
        if (this.slides.length < 5 && controls) {
          controls.style.display = "none";
        }
      },
      autoplayTimeLeft(_s, _time, progress) {
        if (progressCircle) {
          progressCircle.style.backgroundImage = `conic-gradient(#00aeef, #a7c796 ${(1 - progress) * 360}deg, #fff 0)`;
        }
      },
    },
  });
};
