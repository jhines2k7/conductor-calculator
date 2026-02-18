# Specification: Fix Mobile Layout

## Issue
On mobile devices, the history sidebar remains visible and occupies significant width, causing the calculator grid to compress and become unusable.

## Requirements
- The sidebar should be hidden by default on mobile (screen width < 768px).
- Add a toggle button (hamburger or history icon) to show/hide the sidebar on mobile.
- Ensure the calculator container expands to fill the available width on mobile.
- Use a mobile-first responsive approach.
