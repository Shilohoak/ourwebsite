import fs from 'node:fs/promises';
import path from 'node:path';

export const dynamic = 'force-static';

// Our own tweaks to the widget's look: icons before labels, and a black close button.
const OVERRIDES = '<style>#widgetWrapper #channels .channel{flex-direction:row-reverse}#widgetWrapper #widgetBubble.open{background-color:#000}</style>';

// The menu closes itself a few seconds after opening, unless someone is using it
// (pointer over it, or keyboard focus inside).
const CLOSE_AFTER_MS = 6000;
const AUTO_CLOSE = `<script>document.addEventListener('DOMContentLoaded',function(){
var bubble=document.getElementById('widgetBubble'),box=document.getElementById('widgetWrapper');
if(!bubble||!box)return;
var timer,wasOpen=false;
function close(){
if(box.matches(':hover')||box.querySelector(':focus-visible')){timer=setTimeout(close,${CLOSE_AFTER_MS});return}
if(bubble.classList.contains('open'))bubble.click()}
new MutationObserver(function(){
var open=bubble.classList.contains('open');
if(open===wasOpen)return;
wasOpen=open;clearTimeout(timer);
if(open)timer=setTimeout(close,${CLOSE_AFTER_MS})
}).observe(bubble,{attributes:true,attributeFilter:['class']})
})</script>`;

// Document loaded inside the floating contact widget's iframe.
export async function GET() {
  const html = await fs.readFile(path.join(process.cwd(), 'site-html/_bit-assist-iframe.html'), 'utf8');
  return new Response(html.replace('</head>', `${OVERRIDES}${AUTO_CLOSE}</head>`), {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=0, must-revalidate',
      'vercel-cdn-cache-control': 'public, s-maxage=31536000, stale-while-revalidate=86400',
      'cdn-cache-control': 'public, s-maxage=31536000, stale-while-revalidate=86400',
    },
  });
}
