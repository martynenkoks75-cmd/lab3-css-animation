const daySwitch = document.querySelector('.switch');
daySwitch.addEventListener('click', () => {
  const isNight = daySwitch.getAttribute('aria-checked') === 'true';
  daySwitch.setAttribute('aria-checked', String(!isNight));
});

const pager = document.querySelector('.pager');
const previous = pager.querySelector('.prev');
const next = pager.querySelector('.next');
const number = document.querySelector('#page-number');
const lastPage = 5;
let page = 1;

function turnPage(offset) {
  const destination = page + offset;
  if (destination < 1 || destination > lastPage) return;
  page = destination;
  number.value = page + ' / ' + lastPage;
  previous.setAttribute('aria-disabled', String(page === 1));
  next.setAttribute('aria-disabled', String(page === lastPage));
}

previous.addEventListener('click', () => turnPage(-1));
next.addEventListener('click', () => turnPage(1));
pager.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    turnPage(event.key === 'ArrowLeft' ? -1 : 1);
  }
});

const balls = document.querySelector('.balls');
balls.addEventListener('click', () => {
  balls.classList.remove('running');
  void balls.offsetWidth;
  balls.classList.add('running');
});

const bird = document.querySelector('.bird-control');
bird.addEventListener('click', () => {
  const paused = bird.getAttribute('aria-pressed') === 'true';
  bird.setAttribute('aria-pressed', String(!paused));
});

