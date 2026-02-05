# Specification

## Summary
**Goal:** Replace the header’s language toggle with a top-right dropdown selector for Turkish (TR) and English (EN) that preserves existing i18n behavior and localization.

**Planned changes:**
- Update `frontend/src/components/Header.tsx` to replace the current language toggle with a dropdown trigger kept in the top-right of the header on both desktop and mobile.
- Implement a dropdown menu with exactly two options (TR, EN) that calls `setLanguage('tr')` or `setLanguage('en')` on selection and visually indicates the active language.
- Ensure any user-facing text related to the language selector (if any) is localized via the existing `t(...)` i18n mechanism, and that the dropdown is keyboard accessible.

**User-visible outcome:** Users can open a top-right language dropdown in the header (desktop and mobile) and switch instantly between TR and EN, with the current language clearly indicated.
