import lottie from "lottie-web";

import { NullableHtmlElement } from "../../../../types";

interface IParamsMoveTooltip {
  tooltip: NullableHtmlElement;
  tooltipBeak: NullableHtmlElement | undefined;
  tooltipHeight: number;
  pointWidth: number;
  gapPointTooltip?: number;
}

function moveTooltipRight({
  tooltip,
  tooltipBeak,
  tooltipHeight,
  pointWidth,
}: IParamsMoveTooltip) {
  const _top = tooltipHeight / 2 - pointWidth / 2;
  if (tooltip) {
    tooltip.style.right = "auto";
    tooltip.style.left = `${pointWidth + 4}px`;
    tooltip.style.top = `-${_top}px`;
  }

  if (tooltipBeak) {
    tooltipBeak.style.right = "auto";
    tooltipBeak.style.left = "-7px";
    tooltipBeak.style.top = "45%";
    tooltipBeak.style.transform = "rotate(0deg)";
  }
}

function moveTooltipLeft({
  tooltip,
  tooltipBeak,
  tooltipHeight,
  pointWidth,
  gapPointTooltip,
}: IParamsMoveTooltip) {
  if (tooltip) {
    const _top = tooltipHeight / 2 - pointWidth / 2;
    tooltip.style.right = `${pointWidth + (gapPointTooltip ?? 0)}px`;
    tooltip.style.left = "auto";
    tooltip.style.top = `-${_top}px`;
  }

  if (tooltipBeak) {
    tooltipBeak.style.right = "-7px";
    tooltipBeak.style.left = "auto";
    tooltipBeak.style.top = "40%";
    tooltipBeak.style.transform = "rotate(180deg)";
  }
}

function moveTooltipCenter({
  tooltip,
  tooltipBeak,
  pointWidth,
  gapPointTooltip,
}: IParamsMoveTooltip) {
  let tooltipWidth = 0;
  if (tooltip) {
    tooltipWidth = tooltip.clientWidth ?? 0;
    tooltip.style.right = "auto";
    tooltip.style.left = `-${tooltipWidth / 2.7}px`;
    tooltip.style.top = `${pointWidth + (gapPointTooltip ?? 0)}px`;
  }

  let beakRight = tooltipWidth / 1.6 - pointWidth / 2;
  if (tooltipBeak) {
    tooltipBeak.style.right = `${beakRight}px`;
    tooltipBeak.style.left = "auto";
    tooltipBeak.style.top = "-14px";
    tooltipBeak.style.transform = "rotate(90deg)";
  }
}

export function initPointsTooltipPosition() {
  const points: NodeListOf<HTMLElement> = document.querySelectorAll(
    ".js-mainMap__tooltip",
  );
  const _innerWidth = window.innerWidth;

  Array.from(points).forEach((point) => {
    const tooltip: NullableHtmlElement = point.querySelector(
      ".js-mainMap__tooltipBlock",
    );

    const tooltipBeak: NullableHtmlElement | undefined = tooltip?.querySelector(
      ".js-mainMap__tooltipBeak",
    );

    // Принудительно получаем размеры после рендера
    const rect = point.getBoundingClientRect();
    const offsetFromPointLeft = rect.left;
    const offsetFromPointRight = _innerWidth - rect.left;
    const pointWidth = point.offsetWidth || point.clientWidth;

    const tooltipBeakWidth = 7;
    const gapPointTooltip = 4;
    const indentBetweenPointAndTooltip = tooltipBeakWidth + gapPointTooltip;

    // Принудительно получаем размеры тултипа
    const tooltipWidth = tooltip
      ? tooltip.offsetWidth || tooltip.clientWidth || 0
      : 0;
    const tooltipHeight = tooltip
      ? tooltip.offsetHeight || tooltip.clientHeight || 0
      : 0;

    const totalWidthPointTooltip =
      tooltipWidth + pointWidth + indentBetweenPointAndTooltip;

    const haveSpaceRight = offsetFromPointRight >= totalWidthPointTooltip;
    const haveSpaceLeft = offsetFromPointLeft >= tooltipWidth + gapPointTooltip;

    if (haveSpaceRight) {
      moveTooltipRight({
        tooltip,
        tooltipBeak,
        tooltipHeight,
        pointWidth,
      });
    } else if (haveSpaceLeft) {
      moveTooltipLeft({
        tooltip,
        tooltipBeak,
        tooltipHeight,
        pointWidth,
        gapPointTooltip,
      });
    } else {
      moveTooltipCenter({
        tooltip,
        tooltipBeak,
        tooltipHeight,
        pointWidth,
        gapPointTooltip,
      });
    }
  });
}

const lottieContainers = document.querySelectorAll(".js-mainMap__lottie");

lottieContainers.forEach((container) => {
  const lottiePath = container.getAttribute("data-lottie-path");
  if (!lottiePath) return;

  const animation = lottie.loadAnimation({
    container: container,
    renderer: "svg",
    loop: false,
    autoplay: false,
    path: lottiePath,
  });

  const pinShadow = (container.parentElement as HTMLElement)?.querySelectorAll(
    ".js-mainMap__pinShadow",
  );

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animation.goToAndPlay(0, true);
          pinShadow.forEach((shadow) => {
            (shadow as HTMLElement | null)?.classList.add("active");
          });
        } else {
          animation.stop();
        }
      });
    },
    { threshold: 0.2 },
  );

  animation.addEventListener("complete", () => {
    pinShadow.forEach((shadow) => {
      (shadow as HTMLElement | null)?.classList.remove("active");
    });
  });

  observer.observe(container);
});

function adaptMapPinsPosition() {
  const pins = document.querySelectorAll(".js-mainMap__tooltip");
  pins.forEach((pin) => {
    const htmlPin = pin as HTMLElement;
    const top = htmlPin.getAttribute("data-top");
    const left = htmlPin.getAttribute("data-left");
    const topAdaptive = htmlPin.getAttribute("data-top-adaptive");
    const leftAdaptive = htmlPin.getAttribute("data-left-adaptive");
    if (window.innerWidth <= 647 && topAdaptive && leftAdaptive) {
      htmlPin.style.top = `${topAdaptive}%`;
      htmlPin.style.left = `${leftAdaptive}%`;
    } else if (top && left) {
      htmlPin.style.top = `${top}%`;
      htmlPin.style.left = `${left}%`;
    }
  });

  // Принудительно пересчитываем позиции тултипов после изменения позиций пинов
  setTimeout(() => {
    initPointsTooltipPosition();
  }, 100);
}

window.addEventListener("DOMContentLoaded", () => {
  adaptMapPinsPosition();
  // Дополнительный вызов после полной загрузки
  setTimeout(() => {
    initPointsTooltipPosition();
  }, 500);
});
window.addEventListener("resize", adaptMapPinsPosition);
