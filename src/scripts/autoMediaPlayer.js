const playSec = document.getElementById('play_sec');
const navBar = document.getElementById('stick_bot_nav');
const main = document.getElementById('main');
const artistSection = document.getElementById('art_sect');

export function MP() {
  main?.classList.add('hide');
  main?.classList.remove('show');
  playSec?.classList.add('show');
  playSec?.classList.remove('hide');
  navBar?.classList.add('hide');
  navBar?.classList.remove('show');
  artistSection?.classList.add('hide');
  artistSection?.classList.remove('show');
}
