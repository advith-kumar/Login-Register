# DECISIONS.md — Architecture Decision Record Log

# ADR-01: Visual Layout & Styling System
- **Status**: Decided
- **Date**: 2026-06-23
- **Context**: The user requested a login and registration page using HTML and CSS.
- **Decision**: Use a single-card responsive layout that transitions between views using a CSS card-flipping/sliding 3D effect. The design theme will be a premium dark mode utilizing HSL glassmorphism and neon glows (electric blue and magenta).
- **Consequences**: Pure CSS/JS implementation; no React or TailwindCSS dependencies.
