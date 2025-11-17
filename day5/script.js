const btn = document.getElementById('changcolorBtn');
const box = document.querySelector('.box');

btn.addEventListener('click', function() {
  box.style.backgroundColor =
    '#' + Math.floor(Math.random()*16777215).toString(16);
});
