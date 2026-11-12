import { stripTags } from './html-text';

// Fields generated from a post's content when it is saved, instead of typed by hand.

// Cut at a word boundary, adding an ellipsis only when something was cut.
function clip(text: string, max: number) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  const at = cut.lastIndexOf(' ');
  return `${(at > max * 0.6 ? cut.slice(0, at) : cut).replace(/[\s,;:.–—-]+$/, '')}…`;
}

// Meta description: the opening text of the post, sized for Google's ~155 character snippet.
export function deriveDescription(html: string) {
  return clip(stripTags(html), 155);
}

// Blog card excerpt: the first paragraph (or opening text), up to ~200 characters, ending on a sentence if one fits.
export function deriveExcerpt(html: string) {
  const firstParagraph = stripTags(html.match(/<p\b[^>]*>([\s\S]*?)<\/p>/i)?.[1] ?? '') || stripTags(html);
  if (firstParagraph.length <= 200) return firstParagraph;
  const sentence = firstParagraph.slice(0, 200).match(/^[\s\S]*[.!?](?=\s)/)?.[0];
  return sentence && sentence.length > 80 ? sentence : clip(firstParagraph, 200);
}

// WordPress-style slug: lowercase words joined by hyphens, accents and symbols removed.
export function slugify(value: string) {
  return value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/&/g, ' and ')
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 90)
    .replace(/-+$/, '');
}
