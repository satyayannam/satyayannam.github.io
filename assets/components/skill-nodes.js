import { experience, skills } from '../data/content.js';

export function mountSkillNodes(onSelect) {
  const tooltip = document.querySelector('[data-skill-tooltip]');
  const controls = [...document.querySelectorAll('[data-skill]')];
  const skillById = new Map(skills.map(skill => [skill.id, skill]));
  const jobs = new Map(experience.map(job => [job.id, job]));
  const instruction = tooltip.textContent;
  let pinned = null;
  let hovered = null;
  let focused = null;
  let pillar = null;

  function show() {
    const source = hovered || focused || pinned;
    const skill = skillById.get(hovered?.dataset.skill || pillar || source?.dataset.skill);
    const id = skill?.id;
    for (const control of controls) {
      control.classList.toggle('is-active', control.dataset.skill === id);
      control.classList.toggle('is-related', !!skill?.related.includes(control.dataset.skill));
      control.setAttribute('aria-pressed', String(control.dataset.skill === pinned?.dataset.skill));
    }
    const roles = skill?.roles.map(role => {
      const job = jobs.get(role);
      return `${job.role} @ ${job.company}`;
    });
    tooltip.textContent = skill
      ? `> ${skill.name}${skill.familiarity ? ' (familiarity)' : ''} / ${roles.join(' · ') || 'No role listed'}`
      : instruction;
    tooltip.classList.toggle('contextual', !!skill && !pillar);
    onSelect(id);
  }

  for (const control of controls) {
    control.addEventListener('pointerenter', () => { hovered = control; show(); });
    control.addEventListener('pointerleave', () => { hovered = null; show(); });
    control.addEventListener('focus', () => { focused = control; show(); });
    control.addEventListener('blur', () => { focused = null; show(); });
    control.addEventListener('click', () => { pinned = pinned === control ? null : control; show(); });
  }
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && (pinned || hovered || focused || pillar)) {
      pinned = hovered = focused = pillar = null;
      show();
    }
  });
  document.addEventListener('pillar-hover', event => { pillar = event.detail; show(); });
}
