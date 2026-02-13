# Specification

## Summary
**Goal:** Build a single-page Valentine proposal UI that asks “Dear Maatu, will you be my valentine” with “Yes”/“No” actions and Valentine-themed styling, including a bundled static image asset.

**Planned changes:**
- Create a single-page layout that displays the exact question text: "Dear Maatu, will you be my valentine" with two bottom-positioned buttons labeled exactly "Yes" and "No".
- Implement the "Yes" interaction to display the exact message: "You have made Nipun the happiest Bug (singular) in the whole world".
- Implement the "No" interaction to show the exact warning text: "Try Again 😠" and, after dismissing it, return to the main question view.
- Apply a coherent Valentine-themed visual design (colors, typography, spacing, button styling) that remains responsive on mobile and desktop.
- Add and render provided generated static image asset(s) from `frontend/public/assets/generated` as part of the page design.

**User-visible outcome:** Users see a Valentine proposal page with a themed design and image; tapping “Yes” shows the happiness message, and tapping “No” shows “Try Again 😠” then returns them to the main question with both buttons.
