# SPEC.md — Project Specification

> **Status**: `FINALIZED`

## Vision
Create a highly premium, single-card interactive authentication interface that leverages sleek dark mode, HSL-based glassmorphism, and glowing neon accents. The app will feature seamless, delightful transitions between the Login and Registration views.

## Goals
1. **Premium Aesthetic**: Implement a visually stunning interface with a dark theme, glassmorphism, custom typography, and glowing borders.
2. **Interactive Transitions**: Design a single card that flips or slides between Login and Register views with smooth CSS animations.
3. **Robust UX/UI**: Add input field validation, password visibility toggles, focus animations, and a simulated success feedback state.
4. **Responsive & Accessible**: Ensure the page is mobile-friendly and follows basic accessibility (aria attributes, keyboard navigation) and SEO practices.

## Non-Goals (Out of Scope)
- Real backend integration (database, server sessions, OAuth providers).
- Actual email verification sending.
- Reset password flow via email (we can simulate a "Forgot Password" modal or link, but no actual backend reset).

## Users
- Users looking to access a modern web portal who expect a high-fidelity, polished, and secure-feeling entry page.

## Constraints
- Pure HTML, CSS, and Vanilla JavaScript (no external heavy frameworks like React/Next.js, since this is a simple static application).
- Must run locally via any standard static file server or browser launch.
- CSS must be custom/vanilla (no TailwindCSS as requested by design guidelines).

## Success Criteria
- [ ] Visual design achieves premium look with glassmorphism, glows, and custom typography.
- [ ] Users can smoothly switch between the Login and Register views with no layout jumps.
- [ ] Forms validate inputs (email format, password strength, matching passwords on registration).
- [ ] Interactive elements feature hover/focus states and micro-animations.
- [ ] Verified responsive layout from 320px to 1920px width.
- [ ] Interactive simulated success notification triggers upon successful validation.
