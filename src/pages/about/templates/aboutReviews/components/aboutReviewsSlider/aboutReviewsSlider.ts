import Swiper from "swiper";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export function initAboutSlider() {
  return new Swiper(".swiper-js-aboutReviewsSlider", {
    direction: "horizontal",
    speed: 700,
    spaceBetween: 8,
    slidesPerView: "auto",
    breakpoints: {
      565: {
        spaceBetween: 24,
      },

      769: {
        spaceBetween: 32,
      },
    },

    navigation: {
      nextEl: ".js-aboutReviews__sliderButtonRight",
      prevEl: ".js-aboutReviews__sliderButtonLeft",
    },
    modules: [Navigation],
  });
}
