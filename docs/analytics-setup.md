# FidarMahoon · Analytics Setup

A premium brand cannot use Google Analytics — it's invasive, slows the site,
requires cookie banners, and signals tech-startup mentality. We use
privacy-respecting alternatives that align with our values.

═══════════════════════════════════════════════════════════════

## Recommended: Plausible (Best Choice)

**Why:** Plausible is the analytics tool of choice for serious design studios.
Used by Hender Scheme, Aesop's blog, Norm Architects, dozens of premium agencies.

- **Cost:** $9/month (10k pageviews) up to $29/month (100k pageviews)
- **No cookies** — no banner needed
- **GDPR-compliant** by default
- **Lightweight** — 1 KB script (vs Google Analytics 50 KB+)
- **No data sold** — they're funded by subscriptions only
- **Dashboard** — clean, single-page overview
- **Hosted in EU** — Iranian businesses targeting international clients benefit

### Setup

1. Sign up at https://plausible.io
2. Add your domain (fidarmahoon.com)
3. Copy the snippet they provide — it looks like:
   ```html
   <script defer data-domain="fidarmahoon.com" src="https://plausible.io/js/script.js"></script>
   ```
4. Add this snippet inside the `<head>` of EVERY HTML file in your project

### What you get
- Pageviews per page
- Unique visitors
- Top referrers (where traffic comes from)
- Top countries/cities
- Devices and browsers
- Top exit pages
- No personally identifiable information

═══════════════════════════════════════════════════════════════

## Alternative: Fathom Analytics

Similar to Plausible. Slightly more expensive ($14/month start), 
also privacy-respecting. Used by Laravel, Buffer, and other 
respected companies.

URL: https://usefathom.com

═══════════════════════════════════════════════════════════════

## Alternative: Self-hosted Umami (Free)

If you want full data ownership, self-host Umami on a VPS:

URL: https://umami.is

- Free, open-source
- Requires running a database (PostgreSQL) and the Umami app
- More setup work but $0 monthly cost
- Same privacy benefits as Plausible

═══════════════════════════════════════════════════════════════

## What NEVER to install

- **Google Analytics** — slow, invasive, requires cookie banners
- **Facebook Pixel** — ditto, plus brand poison for luxury
- **Hotjar / FullStory** — session recordings violate trust
- **Mixpanel** — overkill for our use case
- **Adobe Analytics** — heavy enterprise tool, wrong shape
- **Any "real-time chat widget"** — Drift, Intercom, etc. break luxury

═══════════════════════════════════════════════════════════════

## Custom Event Tracking (Optional)

With Plausible, you can track specific events without compromising privacy.
Useful events to track:

```javascript
// In your contact form submit handler:
plausible('Contact Form Submitted');

// When someone clicks a project case study:
plausible('Project Viewed', { props: { project: 'house-of-karim' } });

// When someone switches languages:
plausible('Language Switched', { props: { to: 'en' } });
```

These give you insight into what's working without storing personal data.

═══════════════════════════════════════════════════════════════

## Monitoring Beyond Analytics

For uptime and performance monitoring:

### UptimeRobot (free)
https://uptimerobot.com
- Pings your site every 5 minutes
- Sends email/SMS if site goes down
- Free for 50 monitors

### Lighthouse CI (advanced)
Automate Lighthouse tests on every deployment.
Setup: https://github.com/GoogleChrome/lighthouse-ci

═══════════════════════════════════════════════════════════════

## Recommendation Summary

| Tool | Cost | Setup time | Quality |
|---|---|---|---|
| **Plausible** | $9/mo | 5 min | Best choice |
| Fathom | $14/mo | 5 min | Equivalent |
| Umami (self-hosted) | $0 | 1-2 hours | Good if technical |
| UptimeRobot | $0 | 5 min | Add this regardless |

Start with Plausible + UptimeRobot. Total cost: ~$110/year.
This is what serious studios spend.
