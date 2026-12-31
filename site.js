const menu = document.querySelector('.menu');
const nav = document.querySelector('#nav');

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
}

menu.hidden = false;
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
nav.addEventListener('click', () => setMenu(false));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});
function dismissMenu(event) {
  if (!event.target.closest('.mast')) setMenu(false);
}
document.addEventListener('click', dismissMenu);
document.addEventListener('focusin', dismissMenu);

const splash = document.querySelector('#splash');
if (splash) {
  const slides = document.querySelector('.slides');
  const counter = document.querySelector('#counter');
  const scenes = [
    ['charge', splash.alt],
    ['pursuit', 'Zombies swarm a burning ambulance as the Drifter retreats across the forecourt.'],
    ['king', 'The Hollow King and a pack of zombies surround the Drifter outside Marlow Auto.']
  ];
  let index = 0;
  function hideMissingFrame() {
    splash.parentElement.classList.add('failed');
  }
  splash.addEventListener('error', hideMissingFrame);
  splash.addEventListener('load', () => splash.parentElement.classList.remove('failed'));
  if (splash.complete && !splash.naturalWidth) hideMissingFrame();
  slides.hidden = false;
  slides.querySelectorAll('button').forEach((button, i) => {
    button.addEventListener('click', () => {
      index = (index + (i ? 1 : -1) + scenes.length) % scenes.length;
      const [name, alt] = scenes[index];
      splash.src = 'assets/' + name + '.webp';
      splash.alt = alt;
      splash.className = name;
      counter.firstChild.textContent = '0' + (index + 1) + ' ';
      counter.setAttribute('aria-label', 'Screenshot ' + (index + 1) + ' of ' + scenes.length + '. ' + alt);
    });
  });

  const waves = document.querySelector('.waves');
  const clinic = document.querySelector('.cycle .still');
  const buttons = waves.querySelectorAll('button');
  waves.hidden = false;
  buttons.forEach(button => {
    button.addEventListener('click', () => {
      const wave = button.textContent.slice(-1);
      for (const option of buttons) option.setAttribute('aria-pressed', String(option === button));
      clinic.href = 'assets/clinic-' + wave + '.webp';
      const img = clinic.querySelector('img');
      img.src = clinic.href;
      img.alt = wave === '5' ? 'Streetlights pick out the clinic entrance in the dark of wave 5.'
        : 'Eastgate Clinic in the light of wave ' + wave + '.';
      document.querySelector('figcaption').textContent = 'Eastgate Clinic / Wave ' + wave;
    });
  });

  const viewer = document.querySelector('dialog');
  const media = viewer.querySelector('.media');
  const fallback = viewer.querySelector('a');
  const description = viewer.querySelector('p');
  const watch = document.querySelector('.watch');

  // Keep ordinary links usable without JavaScript or native dialog support.
  if (typeof viewer.showModal === 'function') {
    for (const link of document.querySelectorAll('.watch, .still')) {
      link.addEventListener('click', event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        const isMovie = link === watch;
        const element = document.createElement(isMovie ? 'video' : 'img');
        viewer.querySelector('h2').textContent = isMovie ? 'Pre-release gameplay'
          : link.closest('article')?.querySelector('h3').textContent || document.querySelector('figcaption').textContent;
        description.textContent = isMovie
          ? 'Silent pre-release footage. Some encounters were staged with invulnerability enabled. The Drifter fights a horde, weighs three mods, faces the Hollow King and defends the evac pad.'
          : link.querySelector('img').alt;
        if (isMovie) {
          element.controls = true;
          element.playsInline = true;
          element.poster = 'assets/charge.webp';
          element.setAttribute('aria-label', 'Swarmfall gameplay');
          element.setAttribute('aria-describedby', 'description');
        } else {
          element.alt = description.textContent;
        }
        element.addEventListener('error', () => {
          if (!element.isConnected) return;
          description.textContent = isMovie ? 'Video unavailable. Explore the run in stills below.' : element.alt;
          fallback.hidden = !isMovie;
          element.remove();
        });
        media.replaceChildren(element);
        viewer.showModal();
        element.src = link.href;
        if (isMovie) element.play().catch(() => { /* Native controls allow manual playback. */ });
      });
    }
    viewer.querySelector('button').addEventListener('click', () => viewer.close());
    fallback.addEventListener('click', () => viewer.close());
    viewer.addEventListener('click', event => {
      if (event.target === viewer) viewer.close();
    });
    viewer.addEventListener('close', () => {
      media.querySelector('video')?.pause();
      media.replaceChildren();
      fallback.hidden = true;
    });
  }
}
