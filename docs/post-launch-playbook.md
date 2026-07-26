# FidarMahoon · Post-Launch 72-Hour Playbook

What to monitor in the first three days after launch, and how to respond.

═══════════════════════════════════════════════════════════════

## HOUR 0 — Launch Moment

Immediately after the site is live:

- [ ] Open the live URL in a fresh browser (incognito mode)
- [ ] Verify the home page loads correctly
- [ ] Click through every primary nav item
- [ ] Click through every footer link
- [ ] Submit a test contact form to confirm it works
- [ ] Take a screenshot of the home page as a launch record
- [ ] Save the timestamp

═══════════════════════════════════════════════════════════════

## HOUR 1 — Initial Health Check

- [ ] Run Lighthouse audit on home page
- [ ] Verify HTTPS works in 3 browsers (Chrome, Safari, Firefox)
- [ ] Test on your own phone
- [ ] Check that Plausible is recording your visits
- [ ] Verify Google Search Console can see the sitemap

### Critical issues to watch
| Issue | Severity | Response |
|---|---|---|
| Site not loading | Critical | Roll back via Vercel/Netlify dashboard |
| SSL/HTTPS error | Critical | Check DNS records, contact registrar |
| Layout broken | High | Inspect in DevTools, push fix |
| Broken link | Medium | Document, fix within 24 hours |
| Slow page load | Medium | Inspect Network tab, optimize |

═══════════════════════════════════════════════════════════════

## HOURS 2–6 — Cross-Device Validation

Open the site on every device you have access to:

- [ ] iPhone (latest iOS Safari)
- [ ] Android phone (Chrome)
- [ ] iPad
- [ ] MacBook / desktop (Chrome, Safari, Firefox)
- [ ] Windows (Edge, Chrome) — borrow if needed

Take screenshots of anything that looks wrong. Document and fix.

═══════════════════════════════════════════════════════════════

## HOURS 6–24 — Soft Launch Communication

This is the soft launch window. Communicate quietly with:

- [ ] Studio team members (give them the URL, ask for feedback)
- [ ] 3-5 trusted clients (private message: "We've quietly relaunched. Any thoughts welcome.")
- [ ] 3-5 design colleagues you respect (peer review)
- [ ] **Not yet:** social media, press, public announcements

### What to collect:
- Bug reports
- Tone-of-voice feedback
- Typography concerns
- Loading speed complaints
- Anything that surprises you

═══════════════════════════════════════════════════════════════

## DAY 2 — Iteration

Review feedback from Day 1 and address:

- [ ] Fix any critical issues immediately (deploy via git push)
- [ ] Document non-critical issues for the 30-day roadmap
- [ ] Re-run Lighthouse audit to verify no regression
- [ ] Check Plausible analytics — how many visitors? from where?

### Likely issues you'll discover:
- A typo in Farsi copy that the proofreader missed
- An image that's too large or too small on a specific device
- A nav link that doesn't feel "active" enough
- Color contrast that looks fine on your monitor but weak on another

═══════════════════════════════════════════════════════════════

## DAY 3 — Public Launch

If Days 1-2 went well, proceed to public announcement:

- [ ] Post on Instagram (Stories first, then feed)
- [ ] Post on LinkedIn (the studio's official account)
- [ ] Update Are.na profile
- [ ] Email previous clients personally (not a mass blast)
- [ ] Submit to design directories:
  - **Awwwards** — https://awwwards.com/submit
  - **The FWA** — https://thefwa.com
  - **CSSDesignAwards** — https://cssdesignawards.com
  - **SiteInspire** — https://siteinspire.com
  - **Httpster** — https://httpster.net

### Submission tips:
- Use the home page URL
- Submit a high-quality screenshot (1920×1080 or larger)
- Write a brief description matching your brand voice
- Don't submit to all directories on the same day — stagger over a week

═══════════════════════════════════════════════════════════════

## What NOT to do in the first 72 hours

- ❌ Don't make big design changes based on one person's feedback
- ❌ Don't announce publicly until Day 3
- ❌ Don't redesign anything in the first week
- ❌ Don't add features that weren't planned
- ❌ Don't compare your traffic to anyone else's

═══════════════════════════════════════════════════════════════

## Communication Templates

### To a client during soft launch:
"We've quietly relaunched our studio site. I'd value your eye on it before
we announce more broadly. Anything that catches your attention — positive or
critical — is welcome. URL: https://fidarmahoon.com"

### To a peer in design:
"Just shipped the new FidarMahoon site. Honest crit appreciated — what's
working, what isn't. URL: https://fidarmahoon.com"

### Public Instagram post (Day 3):
"FidarMahoon — a studio note.
We've spent the past months quietly rebuilding our presence.
A new home, a new voice.
fidarmahoon.com"

Keep it brief. Resist the urge to over-explain.

═══════════════════════════════════════════════════════════════

## Emergency Rollback Procedure

If something critical breaks after a deployment:

### Vercel:
1. Go to your project dashboard
2. Click "Deployments"
3. Find the previous working deployment
4. Click "..." → "Promote to Production"
5. Within 30 seconds, the site reverts

### Netlify:
1. Go to your site dashboard
2. Click "Deploys"
3. Find the previous working deploy
4. Click "Publish deploy"
5. Site reverts

Always be able to roll back in under 60 seconds.
