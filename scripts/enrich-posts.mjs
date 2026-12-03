// Adds reading links and photos to the blog posts. Safe to re-run: each step is skipped if already done.
//   node --env-file=.env.local scripts/enrich-posts.mjs links    internal + external "Further reading"
//   node --env-file=.env.local scripts/enrich-posts.mjs images   featured + in-body photos; run only
//                                                                after public/blog/*.webp are deployed
// The previous values are saved to archive/ before anything changes.
import fs from 'node:fs';
import { neon } from '@neondatabase/serverless';

const NIMH = 'https://www.nimh.nih.gov/health';
const EXT = {
  adhd: [`${NIMH}/topics/attention-deficit-hyperactivity-disorder-adhd`, 'National Institute of Mental Health: ADHD'],
  anxiety: [`${NIMH}/topics/anxiety-disorders`, 'National Institute of Mental Health: Anxiety disorders'],
  depression: [`${NIMH}/topics/depression`, 'National Institute of Mental Health: Depression'],
  bipolar: [`${NIMH}/topics/bipolar-disorder`, 'National Institute of Mental Health: Bipolar disorder'],
  ptsd: [`${NIMH}/topics/post-traumatic-stress-disorder-ptsd`, 'National Institute of Mental Health: PTSD'],
  ocd: [`${NIMH}/topics/obsessive-compulsive-disorder-ocd`, 'National Institute of Mental Health: OCD'],
  panic: [`${NIMH}/publications/panic-disorder-when-fear-overwhelms`, 'National Institute of Mental Health: Panic disorder'],
  sad: [`${NIMH}/publications/seasonal-affective-disorder`, 'National Institute of Mental Health: Seasonal affective disorder'],
  teen: [`${NIMH}/topics/child-and-adolescent-mental-health`, 'National Institute of Mental Health: Child and adolescent mental health'],
  meds: [`${NIMH}/topics/mental-health-medications`, 'National Institute of Mental Health: Mental health medications'],
  care: [`${NIMH}/topics/caring-for-your-mental-health`, 'National Institute of Mental Health: Caring for your mental health'],
  medline: ['https://medlineplus.gov/mentalhealth.html', 'MedlinePlus: Mental health'],
  coverage: ['https://www.healthcare.gov/coverage/mental-health-substance-abuse-coverage/', 'HealthCare.gov: Mental health coverage'],
  surprises: ['https://www.cms.gov/nosurprises', 'Centers for Medicare & Medicaid Services: No Surprises Act'],
  ada: ['https://www.ada.gov/resources/service-animals-2010-requirements/', 'ADA.gov: Service animal requirements'],
  bon: ['https://www.bon.texas.gov/', 'Texas Board of Nursing'],
};

// slug: [featured photo, in-body photo, related posts, outside sources]
const PLAN = {
  'adult-adhd-symptoms-diagnosis-texas-new-mexico': ['monthly-planner', 'sticky-notes', ['how-to-get-tested-for-adhd-in-texas', 'adhd-and-anxiety-overlap-dual-diagnosis-care'], ['adhd', 'meds']],
  'adhd-in-women-signs-misdiagnosis-and-support': ['planner-pens', 'morning-mug', ['how-to-get-tested-for-adhd-in-texas', 'adult-adhd-symptoms-diagnosis-texas-new-mexico'], ['adhd', 'care']],
  'adhd-and-anxiety-overlap-dual-diagnosis-care': ['sticky-notes', 'walking-path', ['adult-adhd-symptoms-diagnosis-texas-new-mexico', 'anxiety-vs-depression-how-to-tell-the-difference'], ['adhd', 'anxiety']],
  'how-to-get-tested-for-adhd-in-texas': ['open-notebook', 'planner-pens', ['adhd-in-women-signs-misdiagnosis-and-support', 'psychiatrist-cost-with-and-without-insurance-texas'], ['adhd', 'bon']],
  'managing-bipolar-ii-hypomania-and-depressive-episodes': ['stacked-stones', 'bedside-lamp', ['bipolar-disorder-signs-types-and-treatment', 'insomnia-and-mental-health-breaking-the-sleepless-cycle'], ['bipolar', 'meds']],
  'bipolar-disorder-signs-types-and-treatment': ['desert-mountains', 'stacked-stones', ['managing-bipolar-ii-hypomania-and-depressive-episodes', 'psychiatric-medication-management-what-to-expect'], ['bipolar', 'medline']],
  'ptsd-and-trauma-recovery-evidence-based-care': ['sunlit-plant', 'writing-hand', ['panic-attacks-vs-anxiety-attacks-symptoms-and-coping', 'insomnia-and-mental-health-breaking-the-sleepless-cycle'], ['ptsd', 'care']],
  'anxiety-vs-depression-how-to-tell-the-difference': ['rain-window', 'walking-path', ['panic-attacks-vs-anxiety-attacks-symptoms-and-coping', 'navigating-depression-when-therapy-isnt-enough'], ['anxiety', 'depression']],
  'navigating-depression-when-therapy-isnt-enough': ['walking-path', 'sunlit-plant', ['anxiety-vs-depression-how-to-tell-the-difference', 'psychiatric-medication-management-what-to-expect'], ['depression', 'meds']],
  'burnout-vs-clinical-depression-spotting-the-red-flags': ['desk-laptop-phone', 'empty-desk', ['fmla-for-mental-health-texas', 'navigating-depression-when-therapy-isnt-enough'], ['depression', 'care']],
  'insomnia-and-mental-health-breaking-the-sleepless-cycle': ['bedside-lamp', 'morning-mug', ['anxiety-vs-depression-how-to-tell-the-difference', 'holistic-psychiatry-lifestyle-nutrition-and-mental-wellness'], ['care', 'medline']],
  'ocd-treatment-options-medication-and-cbt-strategies': ['writing-hand', 'calm-living-room', ['anxiety-vs-depression-how-to-tell-the-difference', 'psychiatric-medication-management-what-to-expect'], ['ocd', 'meds']],
  'panic-attacks-vs-anxiety-attacks-symptoms-and-coping': ['calm-living-room', 'rain-window', ['anxiety-vs-depression-how-to-tell-the-difference', 'ptsd-and-trauma-recovery-evidence-based-care'], ['panic', 'anxiety']],
  'seasonal-affective-disorder-sad-in-the-southwest': ['morning-mug', 'desert-mountains', ['navigating-depression-when-therapy-isnt-enough', 'insomnia-and-mental-health-breaking-the-sleepless-cycle'], ['sad', 'depression']],
  'holistic-psychiatry-lifestyle-nutrition-and-mental-wellness': ['vegetable-bowl', 'walking-path', ['insomnia-and-mental-health-breaking-the-sleepless-cycle', 'psychiatric-medication-management-what-to-expect'], ['care', 'medline']],
  'psychiatric-medication-management-what-to-expect': ['pill-organizer', 'open-notebook', ['online-psychiatry-prescriptions-texas-new-mexico', 'how-to-choose-the-right-psychiatrist-in-texas'], ['meds', 'medline']],
  'how-telehealth-psychiatry-works-in-texas-new-mexico': ['woman-laptop', 'armchair-lamp', ['online-psychiatry-prescriptions-texas-new-mexico', 'psychiatrist-cost-with-and-without-insurance-texas'], ['care', 'coverage']],
  'online-psychiatry-prescriptions-texas-new-mexico': ['video-call-laptop', 'pill-organizer', ['how-telehealth-psychiatry-works-in-texas-new-mexico', 'psychiatrist-vs-psychiatric-nurse-practitioner'], ['meds', 'bon']],
  'how-to-choose-the-right-psychiatrist-in-texas': ['city-river', 'calm-living-room', ['psychiatrist-vs-psychiatric-nurse-practitioner', 'does-aetna-cover-psychiatrist-visits'], ['care', 'bon']],
  'the-role-of-a-psychiatric-nurse-practitioner-pmhnp': ['armchair-lamp', 'notebook-keyboard', ['psychiatrist-vs-psychiatric-nurse-practitioner', 'psychiatric-medication-management-what-to-expect'], ['bon', 'medline']],
  'psychiatrist-vs-psychiatric-nurse-practitioner': [null, 'armchair-lamp', ['the-role-of-a-psychiatric-nurse-practitioner-pmhnp', 'how-to-choose-the-right-psychiatrist-in-texas'], ['bon', 'medline']],
  'mental-health-care-costs-insurance-coverage-texas-new-mexico': ['paperwork-phone', 'calculator-paper', ['psychiatrist-cost-with-and-without-insurance-texas', 'does-aetna-cover-psychiatrist-visits'], ['coverage', 'surprises']],
  'psychiatrist-cost-with-and-without-insurance-texas': ['calculator-paper', 'paperwork-phone', ['mental-health-care-costs-insurance-coverage-texas-new-mexico', 'does-aetna-cover-psychiatrist-visits'], ['surprises', 'coverage']],
  'does-aetna-cover-psychiatrist-visits': ['notebook-keyboard', 'monthly-planner', ['psychiatrist-cost-with-and-without-insurance-texas', 'how-to-choose-the-right-psychiatrist-in-texas'], ['coverage', 'surprises']],
  'esa-letter-texas-new-mexico': ['dog-on-couch', 'pug-blanket', ['anxiety-vs-depression-how-to-tell-the-difference', 'psychiatrist-vs-psychiatric-nurse-practitioner'], ['ada', 'care']],
  'fmla-for-mental-health-texas': ['empty-desk', 'writing-hand', ['burnout-vs-clinical-depression-spotting-the-red-flags', 'navigating-depression-when-therapy-isnt-enough'], ['care', 'medline']],
  'teen-and-young-adult-mental-health-warning-signs': ['yellow-backpack', 'walking-path', ['how-to-get-tested-for-adhd-in-texas', 'anxiety-vs-depression-how-to-tell-the-difference'], ['teen', 'care']],
  // The three older articles keep their own photos.
  '10-best-mental-health-care-providers-in-texas-new-mexico': [null, null, ['how-to-choose-the-right-psychiatrist-in-texas', 'psychiatrist-vs-psychiatric-nurse-practitioner'], ['care', 'coverage']],
  '10-best-adhd-treatment-consultants-in-texas-new-mexico': [null, null, ['how-to-get-tested-for-adhd-in-texas', 'adult-adhd-symptoms-diagnosis-texas-new-mexico'], ['adhd', 'meds']],
  '10-best-psychiatric-consultants-in-texas-new-mexico-and-why-shiloh-oak-behavioral-health-is-1': [null, null, ['how-to-choose-the-right-psychiatrist-in-texas', 'psychiatric-medication-management-what-to-expect'], ['care', 'bon']],
};

export const PHOTOS = {
  'armchair-lamp': 'A grey armchair with a throw beside a side table and a potted plant',
  'bedside-lamp': 'A bed lit by a small reading lamp in a dark room',
  'calculator-paper': 'A calculator and pen resting on handwritten notes',
  'calm-living-room': 'A bright sitting area with a cream armchair and a small plant',
  'city-river': 'A tree-lined riverside walk between city buildings',
  'desert-mountains': 'Desert grassland and mountains under a blue sky',
  'desk-laptop-phone': 'A person working at a sunlit desk with a laptop and phone',
  'dog-on-couch': 'A dog asleep on the arm of a grey sofa',
  'empty-desk': 'An empty office chair at a desk facing a window',
  'monthly-planner': 'An open monthly planner on a wooden table',
  'morning-mug': 'A steaming mug on a table in morning sunlight',
  'notebook-keyboard': 'Spiral notebooks stacked on a white desk',
  'open-notebook': 'A blank open notebook with a pen and pencils',
  'paperwork-phone': 'Forms, a phone calculator and a cup of coffee on a desk',
  'pill-organizer': 'A hand placing a tablet in a weekly pill organiser',
  'planner-pens': 'A monthly planner with two pens',
  'pug-blanket': 'A pug resting on a blanket on a sofa',
  'rain-window': 'Raindrops on a window pane',
  'stacked-stones': 'Smooth dark stones balanced in a stack',
  'sticky-notes': 'Three blank sticky notes and a marker',
  'sunlit-plant': 'A trailing plant by a window in warm light',
  'vegetable-bowl': 'A bowl of colourful fresh vegetables',
  'video-call-laptop': 'A laptop showing a video call beside a mug',
  'walking-path': 'A person walking along a path through trees',
  'woman-laptop': 'A person smiling at a laptop at home',
  'writing-hand': 'A hand writing in a notebook',
  'yellow-backpack': 'A yellow backpack beside a cup of coloured pencils',
};

const step = process.argv[2];
if (step !== 'links' && step !== 'images') throw new Error('Pass "links" or "images".');

if (step === 'images') {
  const missing = Object.keys(PHOTOS).filter((n) => !fs.existsSync(`public/blog/${n}.webp`));
  if (missing.length) throw new Error(`Missing image files: ${missing.join(', ')}`);
}

const sql = neon(process.env.DATABASE_URL);
const rows = await sql`SELECT slug, title, image, image_alt, image_position, content, status FROM posts ORDER BY slug`;
fs.mkdirSync('archive', { recursive: true });
fs.writeFileSync(`archive/posts-backup-before-${step}-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(rows, null, 2));

const titles = new Map(rows.map((r) => [r.slug, r.title]));
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function withLinks(content, related, sources) {
  if (content.includes('Further reading')) return content;
  const items = [
    ...related.filter((s) => titles.has(s)).map((s) => `<li><a href="/${s}/">${esc(titles.get(s))}</a></li>`),
    ...sources.map((k) => `<li><a href="${EXT[k][0]}" target="_blank" rel="noopener">${esc(EXT[k][1])}</a></li>`),
  ].join('\n');
  const block = `<h2>Further reading</h2>\n<ul>\n${items}\n</ul>\n`;
  const at = content.indexOf('<h2>Talk with us</h2>');
  return at === -1 ? `${content}\n${block}` : content.slice(0, at) + block + content.slice(at);
}

// Places the photo before the third section heading (or the second, in short posts).
function withPhoto(content, name) {
  if (/<img\b/.test(content)) return content;
  const heads = [...content.matchAll(/<h[23]\b/g)].map((m) => m.index);
  const at = heads[2] ?? heads[1] ?? heads[0] ?? content.length;
  const img = `<p><img src="/blog/${name}.webp" alt="${esc(PHOTOS[name])}" width="1600" height="1067" loading="lazy" decoding="async" /></p>\n`;
  return content.slice(0, at) + img + content.slice(at);
}

let changed = 0;
for (const row of rows) {
  const plan = PLAN[row.slug];
  if (!plan) {
    console.log('no plan for', row.slug);
    continue;
  }
  const [featured, inline, related, sources] = plan;
  const content = step === 'links' ? withLinks(row.content, related, sources) : inline ? withPhoto(row.content, inline) : row.content;
  const image = step === 'images' && featured ? `/blog/${featured}.webp` : row.image;
  const alt = step === 'images' && featured ? PHOTOS[featured] : row.image_alt;
  const position = step === 'images' && featured ? 'center' : row.image_position;
  if (content === row.content && image === row.image && alt === row.image_alt) continue;
  await sql`UPDATE posts SET content = ${content}, image = ${image}, image_alt = ${alt}, image_position = ${position}, updated_at = now() WHERE slug = ${row.slug}`;
  changed++;
}
console.log(`${step}: updated ${changed} of ${rows.length} posts`);
