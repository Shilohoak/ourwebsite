// The consultation form page is hidden: any link still pointing at it (in a page, a post or the
// old WordPress markup) is sent to the Alma booking page instead, as the page is served.
import { BOOKING } from './site-footer.mjs';

const OLD_TARGET = /\shref=(["'])(?:https?:\/\/(?:www\.)?shilohoak\.(?:health|org))?\/free-consult(?:ation)?\/?(?:[?#][^"']*)?\1/i;

/** @param {string} html */
export function withBookingLinks(html) {
  return html.replace(/<a\b[^>]*>/gi, (tag) => {
    if (!OLD_TARGET.test(tag)) return tag;
    const rest = tag.replace(OLD_TARGET, '').replace(/\s(?:target|rel)=(["'])[^"']*\1/gi, '');
    return `<a href="${BOOKING}" target="_blank" rel="noopener"${rest.slice(2)}`;
  });
}
