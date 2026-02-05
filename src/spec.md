# Specification

## Summary
**Goal:** Add an instant, app-wide Turkish/English language switcher in the top-right header that translates all user-facing UI text and persists the user’s selection.

**Planned changes:**
- Implement a frontend i18n system with a single source of truth for current language and a consistent translation API (e.g., `t('key')`) used across the app.
- Create and wire Turkish (tr) and English (en) translation dictionaries covering all existing user-facing UI strings across all sections/pages (including mini-games and spiritual subsections).
- Add a top-right header language toggle (TR/EN) that switches language instantly on both desktop and mobile without reload/navigation.
- Persist selected language locally and restore it automatically on subsequent visits; use a deterministic default when no saved choice exists.

**User-visible outcome:** Users can tap/click a TR/EN toggle in the top-right of the header to instantly switch the entire app UI between Turkish and English, and their choice is remembered when they return.
