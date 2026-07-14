let scrollState = {
  y: 0,
};

function setScrollStateY(value: number) {
  scrollState.y = value;
}

export const disableScroll = () => {
  setScrollStateY(window.scrollY);
  document.body.style.position = "fixed";
  document.body.style.top = `-${scrollState.y}px`;
  document.body.style.left = "0";
  document.body.style.right = "0";
  document.body.style.width = "100%";
};

export const enableScroll = () => {
  document.body.style.position = "";
  document.body.style.top = "";
  document.body.style.left = "";
  document.body.style.right = "";
  document.body.style.width = "";
  window.scrollTo(0, scrollState.y);
};
