# Specification

## Summary
**Goal:** Add an `app-ads.txt` file for Google AdMob verification to the Mistikhane PWA.

**Planned changes:**
- Create `frontend/public/app-ads.txt` with the exact content: `google.com, pub-7936595519986908, DIRECT, f08c47fec0942fa0`
- Ensure the file is served statically at `/app-ads.txt` and is not intercepted or cached by the service worker

**User-visible outcome:** Google's crawler can verify AdMob publisher ownership by accessing `https://mistikhane-progressive-web-app-cfs.caffeine.xyz/app-ads.txt`.
