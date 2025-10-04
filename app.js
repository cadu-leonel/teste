// Registro do Service Worker e lógica de instalação PWA
const swStatus = document.getElementById('swStatus');
if ('serviceWorker' in navigator) {
  window.addEventListener('load', async () => {
    try {
      const reg = await navigator.serviceWorker.register('./sw.js');
      swStatus.textContent = 'Service Worker ativo (escopo: ' + reg.scope + ')';
    } catch (e) {
      swStatus.textContent = 'Falha ao registrar o Service Worker';
      console.error(e);
    }
  });
}

// Captura do evento de instalação (Android/Chromium)
let deferredPrompt;
const installBtn = document.getElementById('installBtn');
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  installBtn.disabled = false;
});

installBtn?.addEventListener('click', async () => {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  const choice = await deferredPrompt.userChoice;
  if (choice.outcome === 'accepted') {
    installBtn.disabled = true;
  }
  deferredPrompt = null;
});

// Exemplo de algoritmo de triagem (DEMO)
window.avaliar = function () {
  const alerta = document.getElementById('alerta').value;
  const pas = parseInt(document.getElementById('pas').value || '0', 10);
  const out = document.getElementById('resultado');
  if (alerta === 'sim' || pas >= 160) {
    out.textContent = 'Risco elevado: priorizar avaliação imediata.';
  } else {
    out.textContent = 'Sem sinais de alto risco neste filtro inicial. Manter vigilância.';
  }
};
