// The consultation request form. It replaces the WordPress (WPForms) embed on the
// home and free consultation pages. Edit the markup here, then run
// `node scripts/consult-form.mjs` to update the pages. The mirror script uses it
// too, so a rebuild keeps this form. Behaviour: public/site-forms.js.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const SERVICES = [
  'Psychiatric Evaluations',
  'Bipolar',
  'Medication Management',
  'Anxiety & Depression Support',
  'Eating Disorder Care',
  'Accommodation Letters',
  'ADHD Treatment',
  'Others',
];

const escape = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function field({ name, label, type = 'text', autocomplete, max, wide }) {
  const attrs = `id="consult-${name}" name="${name}" maxlength="${max}"${autocomplete ? ` autocomplete="${autocomplete}"` : ''} required`;
  const control = type === 'textarea' ? `<textarea ${attrs} rows="5"></textarea>` : `<input type="${type}" ${attrs}>`;
  return `<p class="so-field${wide ? ' so-wide' : ''}"><label for="consult-${name}">${label}</label>${control}</p>`;
}

const formHtml = () => `<!-- consult-form -->
<form class="so-form" id="consult-form" method="post" action="/api/contact/">
<noscript><p class="so-wide">Please enable JavaScript to send this form, or call (210) 338-9701.</p></noscript>
${field({ name: 'firstName', label: 'First name', autocomplete: 'given-name', max: 100 })}
${field({ name: 'lastName', label: 'Last name', autocomplete: 'family-name', max: 100 })}
${field({ name: 'phone', label: 'Phone number', type: 'tel', autocomplete: 'tel', max: 30 })}
${field({ name: 'email', label: 'Email address', type: 'email', autocomplete: 'email', max: 254 })}
<fieldset class="so-wide so-services"><legend>Select services needed</legend>
${SERVICES.map((s) => `<label><input type="checkbox" name="services" value="${escape(s)}"> ${escape(s)}</label>`).join('\n')}
</fieldset>
${field({ name: 'subject', label: 'Subject', max: 200, wide: true })}
${field({ name: 'message', label: 'Message', type: 'textarea', max: 4500, wide: true })}
<p class="so-wide"><button type="submit">Send Message</button></p>
</form>
<!-- /consult-form -->`;

const WPFORMS_EMBED = /<div class="wpforms-container[^"]*" id="wpforms-2715">[\s\S]*?<\/form>\s*<\/div>(?:\s*<!-- \.wpforms-container -->)?/;
const OWN_FORM = /<!-- consult-form -->[\s\S]*?<!-- \/consult-form -->/;

export function replaceConsultForm(html) {
  const found = html.match(OWN_FORM) ?? html.match(WPFORMS_EMBED);
  if (!found) return html;
  return html.replace(found[0], () => formHtml());
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'site-html');
  for (const name of ['index.html', 'free-consultation.html']) {
    const file = path.join(dir, name);
    fs.writeFileSync(file, replaceConsultForm(fs.readFileSync(file, 'utf8')));
    console.log('updated', name);
  }
}
