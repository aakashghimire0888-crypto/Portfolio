'use strict';

const byId = id => document.getElementById(id);
const links = [...document.querySelectorAll('#chapters a')];

// I keep real links so a reviewer can bookmark any example and use Back.
function showChapter() {
  const index = links.findIndex(link => link.hash === location.hash);
  if (index < 0 && document.querySelector('[aria-current]')) return;
  const current = Math.max(index, 0);
  links.forEach((link, position) => {
    document.querySelector(link.hash).hidden = position !== current;
    if (position === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
  const next = links[(current + 1) % links.length];
  byId('next').href = next.hash;
  byId('next').textContent = 'Next · ' + next.lastChild.textContent + ' →';
  if (index >= 0) byId('chapters').scrollIntoView();
}
window.addEventListener('hashchange', showChapter);
showChapter();

// I model a single result in memory so this demo also runs from a ZIP.
let result = null;
function submitScore(a, b) {
  if (result) return '409 Conflict · Result already recorded.';
  if (![a, b].every(n => Number.isSafeInteger(n) && n >= 0)) {
    return '400 Bad Request · Use whole, non-negative points.';
  }
  const high = Math.max(a, b);
  const lead = Math.abs(a - b);
  if (high < 7 || lead < 2) return '422 · Play on. No winner yet.';
  if (high > 7 && lead > 2) return '422 · Play would have ended earlier.';
  result = { sam: a, riya: b };
  return '201 Created · ' + (a > b ? 'Sam' : 'Riya') + ' wins.';
}

byId('scores').addEventListener('submit', event => {
  event.preventDefault();
  byId('response').textContent = submitScore(
    byId('home').valueAsNumber, byId('away').valueAsNumber
  );
  if (result) byId('record').textContent = 'Saved · Sam ' + result.sam + ' – ' + result.riya + ' Riya';
});
byId('scores').addEventListener('reset', () => {
  result = null;
  byId('response').textContent = 'POST /matches/42/results';
  byId('record').textContent = 'No result saved';
});

function makePass(event) {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  byId('pass').textContent = 'Registered locally · ' +
    data.get('player').trim() + ' · Saturday ' + data.get('session');
}
const registration = byId('register');
registration.addEventListener('submit', makePass);
function clearPass() {
  byId('pass').textContent = 'Your player pass will appear here.';
}
registration.addEventListener('input', clearPass);
registration.addEventListener('reset', clearPass);

// I measure the actual space so the readout stays accurate on small phones.
const preview = document.querySelector('.preview');
function resizeTicket() {
  if (!preview.parentElement.clientWidth) return;
  const slider = byId('size');
  const scale = Math.min(1, preview.parentElement.clientWidth / Number(slider.value));
  preview.style.width = slider.value + 'px';
  preview.style.transform = 'scale(' + scale + ')';
  preview.parentElement.style.height = Math.ceil(preview.offsetHeight * scale) + 'px';
  const columns = getComputedStyle(preview.firstElementChild).gridTemplateColumns;
  byId('measure').textContent = preview.clientWidth + 'px · ' +
    (columns.includes(' ') ? 'Two columns' : 'One column');
}
byId('size').addEventListener('input', resizeTicket);
byId('theme').addEventListener('change', event => {
  preview.dataset.theme = event.target.value;
});
new ResizeObserver(resizeTicket).observe(preview.parentElement);

const frame = document.querySelector('iframe');
function scaleBoard() {
  const width = Number(byId('viewport').value);
  const scale = Math.min(1, frame.parentElement.clientWidth / width);
  frame.style.width = width + 'px';
  frame.style.height = (width < 768 ? 365 : 210) + 'px';
  frame.style.transform = 'scale(' + scale + ')';
  frame.parentElement.style.height = Math.ceil(frame.offsetHeight * scale) + 'px';
}
byId('viewport').addEventListener('change', scaleBoard);
new ResizeObserver(scaleBoard).observe(frame.parentElement);

const wins = { Sam: 0, Riya: 0 };
const coin = document.querySelector('.coin');
function toss(random = Math.random) {
  return random() < 0.5 ? 'Heads' : 'Tails';
}
function play(amount) {
  const call = byId('call').value;
  let face, winner;
  for (let i = 0; i < amount; i++) {
    face = toss();
    winner = face === call ? 'Sam' : 'Riya';
    wins[winner]++;
  }
  render(face, winner);
}
function render(face, winner) {
  byId('sam').textContent = wins.Sam;
  byId('riya').textContent = wins.Riya;
  byId('total').textContent = wins.Sam + wins.Riya;
  coin.textContent = face || 'AG';
  byId('winner').textContent = face
    ? 'Last flip · ' + face + ' · ' + winner + ' chooses first.'
    : 'Make your call and flip the coin.';
  coin.getAnimations().forEach(animation => animation.cancel());
  if (face && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    coin.animate([
      { transform: 'rotateX(0deg)' },
      { transform: 'translateY(-12px) rotateX(180deg)' },
      { transform: 'rotateX(360deg)' }
    ], 420);
  }
}
byId('flip').addEventListener('click', () => play(1));
byId('batch').addEventListener('click', () => play(100));
byId('clear').addEventListener('click', () => {
  wins.Sam = wins.Riya = 0;
  render();
});

// I show the actual functions here so the examples stay in sync with my code.
byId('score-source').textContent = submitScore.toString();
byId('form-source').textContent = makePass.toString();
byId('flip-source').textContent = toss.toString();
byId('play-source').textContent = play.toString();
