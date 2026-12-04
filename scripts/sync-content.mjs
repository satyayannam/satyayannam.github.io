import { readFile, writeFile } from 'node:fs/promises';
import { education, experience, profile, skillGroups, skills, terminal } from '../assets/data/content.js';
import { timelineMarkup } from '../assets/components/timeline.js';

// Regenerate the static page after editing the content data. No runtime build is needed.
const url = new URL('../index.html', import.meta.url);
const original = await readFile(url, 'utf8');
const encode = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const founder = experience.find(job => job.id === 'suprgig');
const skillById = new Map(skills.map(skill => [skill.id, skill]));
const email = `<a class="button primary" href="mailto:${profile.email}">${profile.email}</a>`;
const linkedin = `<a class="button ghost" href="${profile.linkedin}" target="_blank" rel="noopener noreferrer">${profile.linkedin.slice(8)}</a>`;
const blocks = {
  seo: `<title>${encode(profile.seo)}</title>
    <meta name="description" content="${encode(profile.seo)}">
    <meta property="og:type" content="profile">
    <meta property="og:url" content="https://satyayannam.github.io/">
    <meta property="og:title" content="${encode(profile.seo)}">
    <meta property="og:description" content="${encode(profile.seo)}">
    <meta property="og:image" content="https://satyayannam.github.io/assets/og.svg">
    <meta property="og:image:alt" content="${encode(profile.seo)}">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${encode(profile.seo)}">
    <meta name="twitter:description" content="${encode(profile.seo)}">
    <meta name="twitter:image" content="https://satyayannam.github.io/assets/og.svg">`,
  hero: `${terminal.lines.map(({ command, output }, index) => `
            <div class="terminal-line">
              ${command ? `<span>${encode(command)}</span>
              ` : ''}<div class="terminal-result">
                ${index === 0 ? '<h1 id="hero-title" class="hero-name">' : '<p>'}<span class="terminal-output" data-terminal-output aria-hidden="true">${encode(output)}</span><span class="sr-only">${encode(output)}</span>${index === 0 ? '</h1>' : '</p>'}
              </div>
            </div>`).join('')}
            <p class="hero-location">${profile.location}</p>
            <div class="hero-actions">${email}${linkedin}
              <a class="button" href="assets/resume.pdf" download="Satya_Yannam_Resume_Portfolio.pdf">Download Resume</a>
            </div>`,
  about: `${profile.about.map(paragraph => `<p class="about-copy">${encode(paragraph)}</p>`).join('\n            ')}
            <div class="featured-project" aria-labelledby="featured-title">
              <h3 id="featured-title">~/featured</h3>
              <article class="featured-card reveal">
                <h4>${founder.company}</h4>
                <p>${founder.bullets[0]}</p>
                <a class="button" href="${founder.link}" target="_blank" rel="noopener noreferrer">Visit site<span class="sr-only"> for ${founder.company}</span></a>
              </article>
            </div>`,
  skills: `<div class="skills-grid">
    ${skillGroups.map(({ name, ids }) => `<article class="skill-card reveal">
      <h3>${encode(name)}</h3>
      <div class="skill-nodes">${ids.map(id => {
        const skill = skillById.get(id);
        return `<button type="button" class="skill-node" data-skill="${id}" aria-pressed="false">${encode(skill.name)}${skill.familiarity ? ' <small>familiarity</small>' : ''}</button>`;
      }).join('')}</div>
    </article>`).join('\n    ')}
    </div>`,
  experience: timelineMarkup(),
  education: `<div class="education-card reveal">
    <div class="git-command"><span>~</span> cat education.txt</div>
    <p class="time">${education.dates}</p>
    <h3>${education.school}</h3>
    <p>${education.degree}</p>
    <h3>Certifications &amp; training</h3>
    <ul class="role-bullets">${education.training.map(([provider, course]) => `<li><strong>${provider}</strong> · ${encode(course)}</li>`).join('')}</ul>
    </div>`,
  contact: `<div class="contact-actions">${email}
    <button class="button" type="button" data-copy-email>Copy Email</button>${linkedin}</div>`,
  footer: encode(profile.title),
};

let html = original;
for (const [key, value] of Object.entries(blocks)) {
  const marker = new RegExp(`<!-- content:${key} -->[\\s\\S]*?<!-- /content:${key} -->`);
  if (!marker.test(html)) throw new Error(`Missing content markers for ${key}`);
  html = html.replace(marker, () => `<!-- content:${key} -->\n${value.trim()}\n<!-- /content:${key} -->`);
}
if (html !== original) await writeFile(url, html);
console.log('Static portfolio content synchronized.');
