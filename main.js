
const menuBtn = document.getElementById('menu-btn');
const menu = document.getElementById('menu');


// 2. toggle للـ hidden class
menuBtn.addEventListener('click', () => {
  menu.classList.toggle('hidden'); // يظهر أو يخفي المينيو
});
