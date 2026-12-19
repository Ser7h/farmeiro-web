'use strict';
const origin = 'https://abcam-central-cultivo.anandavida.chatgpt.site';
const frame = document.getElementById('area');
const entrance = document.getElementById('entrada');
const status = document.getElementById('estado');
let ready = false;
let timer;

function openCentral() {
  ready = false;
  status.textContent = 'Abrindo a central…';
  entrance.hidden = false;
  frame.hidden = true;
  document.getElementById('central').classList.remove('ready');
  frame.src = origin + '/';
  clearTimeout(timer);
  timer = setTimeout(() => {
    if (!ready) status.textContent = 'Entre na sua conta autorizada para consultar a central.';
  }, 8500);
}

window.addEventListener('message', event => {
  if (event.origin !== origin || event.source !== frame.contentWindow || event.data !== 'abcam-central-ready-v1') return;
  ready = true;
  clearTimeout(timer);
  entrance.hidden = true;
  frame.hidden = false;
  document.getElementById('central').classList.add('ready');
});
document.getElementById('atualizar').addEventListener('click', openCentral);
openCentral();
