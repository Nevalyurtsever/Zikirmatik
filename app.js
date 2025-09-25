const mtn = document.getElementById('mtn');
const incBtn = document.getElementById('buton');
const resetBtn = document.getElementById('resetBtn');

// localStorage'dan yükle
let sayac = Number(localStorage.getItem('sayac') || 0);

// ilk render
render();

// artır
incBtn.addEventListener('click', () => {
  sayac++;
  if (navigator.vibrate) navigator.vibrate(10); // destek varsa minik titreşim
  persist();
  render();
});

// sıfırla
resetBtn.addEventListener('click', () => {
  sayac = 0;
  persist();
  render();
});

function persist(){
  localStorage.setItem('sayac', String(sayac));
}

function render(){
  mtn.textContent = sayac;
}
