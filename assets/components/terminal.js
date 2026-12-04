import { terminal } from '../data/content.js';

export function mountTerminal(reduced) {
  const outputs = [...document.querySelectorAll('[data-terminal-output]')];
  const boot = document.querySelector('[data-boot]');
  if (reduced.matches) { boot.remove(); return; }
  boot.textContent = terminal.boot;
  boot.classList.add('boot-active');
  outputs.forEach(output => { output.textContent = ''; });
  outputs[0].classList.add('is-typing');
  let line = 0;
  let length = 0;
  let timer;

  function finish() {
    clearTimeout(timer);
    boot.remove();
    outputs.forEach((output, index) => {
      output.textContent = terminal.lines[index].output;
      output.classList.remove('is-typing');
    });
  }

  function type() {
    if (!document.hidden) {
      const { output } = terminal.lines[line];
      outputs[line].textContent = output.slice(0, ++length);
      if (length === output.length) {
        outputs[line].classList.remove('is-typing');
        length = 0;
        if (++line === outputs.length) return;
        outputs[line].classList.add('is-typing');
      }
    }
    timer = setTimeout(type, 24);
  }

  reduced.addEventListener('change', finish, { once: true });
  document.querySelector('[data-motion-toggle]').addEventListener('click', finish, { once: true });
  setTimeout(() => boot.remove(), 1100);
  timer = setTimeout(type, 850);
}
