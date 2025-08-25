const el = document.querySelector(".typing");
const text = el.getAttribute("data-text");
let i = 0;
let forward = true;

(function type() {
  el.textContent = text.slice(0, i);

  if (forward) {
    if (i < text.length) i++;
    else {
      forward = false;
      setTimeout(type, 2000); // espera 2s antes de apagar
      return;
    }
  } else {
    if (i > 0) i--;
    else {
      forward = true;
      setTimeout(type, 100); // pequena pausa antes de digitar de novo
      return;
    }
  }

  setTimeout(type, forward ? 100 : 50); // velocidade digitar/apagar
})();

