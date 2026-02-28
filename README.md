# KodNest Premium Build System

## Quick Start

```bash
npm install
npm run build
npm run dev
```

Open `http://localhost:5173`

### First Time Setup

If you see a blank page, clear your browser's localStorage:
- Press `F12` to open Developer Tools
- Go to Console tab
- Type: `localStorage.clear()` and press Enter
- Refresh the page

## AI Resume Builder

Premium resume builder with live preview, ATS scoring, templates, and export.

### Features

- 3 Professional Templates with Visual Thumbnails
  - Classic: Traditional single-column, serif headings, horizontal rules
  - Modern: Two-column layout with colored sidebar
  - Minimal: Clean single-column, generous whitespace, no borders
- 5 Color Themes (Teal, Navy, Burgundy, Forest, Charcoal)
- Visual Template Picker with thumbnail previews
- Live Preview with Real-time Updates
- ATS Readiness Score (0-100) with Circular Progress
  - 0-40: Red "Needs Work"
  - 41-70: Amber "Getting There"
  - 71-100: Green "Strong Resume"
- Smart Improvement Suggestions (top 5, sorted by impact)
- Deterministic Scoring Algorithm:
  - Name (+10), Email (+10), Phone (+5)
  - Summary >50 chars (+10)
  - Action verbs in summary (+10)
  - Experience with description (+15)
  - Education (+10)
  - 5+ Skills (+10)
  - 1+ Project (+10)
  - LinkedIn (+5), GitHub (+5)
- Skills Section (3 categories with tag input)
- Projects Section (accordion with tech stacks)
- Bullet Discipline Guidance
- Print/PDF Export with toast notification
- Copy as Plain Text
- Auto-save to localStorage
- Mobile responsive design

### Routes

- `/` - Home
- `/builder` - Resume builder
- `/preview` - Preview with export options
- `/proof` - Proof page
- `/rb/01-problem` through `/rb/08-ship` - Build track system (8 steps)
- `/rb/proof` - Final submission and proof of completion

### Build Track System (/rb/proof)

Complete project submission system with:
- 8-step completion overview
- 10-item test checklist
- Artifact collection (Lovable, GitHub, Deploy links)
- URL validation
- Shipped status badge (unlocks when all requirements met)
- Final submission export

### Tech Stack

- React 18
- React Router 6
- Zustand (state management)
- Vite

## Build Track System

8-step gating system for Project 3 (AI Resume Builder).

Routes: `/rb/01-problem` through `/rb/08-ship` and `/rb/proof`
