const input = document.querySelector(".slider__input");
const image = document.querySelector(".slider__image");

const resizeImage = _.debounce(() => {
  const value = input.value;
  image.style.width = value + "px";
}, 200); // викликається раз на 200 мс

input.addEventListener("input", resizeImage);
