let sliderList = document.querySelector('.slider .list');
let items = document.querySelectorAll('.slider .item');
let next = document.getElementById('next');
let prev = document.getElementById('prev');
let thumbs = document.querySelectorAll('.thumbnail .thumb');

let index = 0;

function updateSlider() {
  sliderList.style.transform = `translateX(-${index * 100}%)`;

  document.querySelector('.thumbnail .thumb.active').classList.remove('active');
  thumbs[index].classList.add('active');
}

// Next
next.onclick = function () {
  index++;
  if (index >= items.length) index = 0;
  updateSlider();
};

// Prev
prev.onclick = function () {
  index--;
  if (index < 0) index = items.length - 1;
  updateSlider();
};

// Click thumbnails
thumbs.forEach((thumb, i) => {
  thumb.onclick = function () {
    index = i;
    updateSlider();
  };
});
