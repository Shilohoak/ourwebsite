// Vercel Web Analytics for the plain HTML pages. The numbers show on the admin overview.
import { inject } from '/vendor/vercel-analytics.mjs';

// Its collection endpoints only exist on Vercel, so local previews skip it.
if (!['localhost', '127.0.0.1'].includes(location.hostname)) inject();
