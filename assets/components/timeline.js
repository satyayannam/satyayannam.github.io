import { experience } from '../data/content.js';

export function timelineMarkup() {
  // The markup uses portfolio content maintained in the repository.
  return experience.map((job, i) => `
    <article class="timeline-item reveal" id="${job.id}" data-accent="${job.accent}">
      <div class="commit-meta">
        <span>commit / ${String(experience.length - i).padStart(2, '0')}</span>
        <div class="role-badges">
          ${job.accent === 'founder' ? '' : `<span class="cloud-badge">${{ azure: 'Azure', aws: 'AWS', gcp: 'GCP' }[job.accent]}</span>`}
          ${job.present ? '<span class="present-badge">● PRESENT</span>' : '<span>merged</span>'}
        </div>
      </div>
      <p class="time">${job.dates}</p>
      <h3>${job.role}<span class="company">${job.company}</span></h3>
      <p class="role-location">${[job.type, job.location].filter(Boolean).join(' · ')}</p>
      <details open><summary>Role details <span aria-hidden="true">±</span></summary>
        <ul class="role-bullets">${job.bullets.map(bullet => `<li>${bullet}</li>`).join('')}</ul>
        ${job.tags ? `<div class="tag-row">${job.tags.map(([name, id]) => `<button type="button" class="skill-tag" data-skill="${id}" aria-pressed="false">${name}</button>`).join('')}</div>` : ''}
        ${job.link ? `<a class="suprgig-link" href="${job.link}" target="_blank" rel="noopener noreferrer"><span><small>${job.linkTitle}</small>${job.linkLabel}</span></a>` : ''}
      </details>
    </article>`).join('').replace(/^[ \t]+$/gm, '');
}
