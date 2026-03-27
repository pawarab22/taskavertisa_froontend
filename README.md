# Knowledge Base UI Implementation

## Overview
This project is a pixel-perfect, responsive front-end application built with React and Tailwind CSS. The assignment goal was to meticulously replicate a two-screen Knowledge Base Figma design, featuring a functional top header, a side navigation menu, a dynamic grid of content cards, and a sophisticated slide-out creation drawer.

## 🚀 Technical Stack
- **Framework**: React (Functional Components & Hooks)
- **Build Tool**: Vite (Lightning-fast HMR and optimized builds)
- **Styling**: Tailwind CSS (Utility-first styling for precise layouts and overrides)
- **Icons**: Lucide React (Clean, minimal, and scalable SVG icons)

## 📁 System Architecture & Directory Structure
The UI was meticulously broken down into highly cohesive, reusable components stored within `src/components/`, strictly following the principle of Separation of Concerns.

```text
src/
├── App.jsx                 # Application layout shell (orchestrates Header, Sidebar, and Main Area)
├── index.css               # Global styles and Tailwind overrides (CSS Variables config)
├── main.jsx                # React Entry Point
└── components/
    ├── TopHeader.jsx       # Floating Top Navbar (Brand SVG Logo, Global Search Bar, Profile Avatar)
    ├── Sidebar.jsx         # Left navigation menu mapping grouped logical sections and active states
    ├── KnowledgeBase.jsx   # Core view handling populated Card Grids, Empty State logic, and Pagination
    └── CreateDrawer.jsx    # Pop-up right side drawer for the "Create New" form overlay
```

## 🎨 Design Implementation Details
- **Brand Colors**: Integrated the exact brand colors utilizing Tailwind's flexible utility syntax:
  - **Primary Color**: HEX `#4F46E5`
  - **Secondary Color**: HEX `#1E1B4B`
- **Typography & Spacing**: Analyzed and recreated the structural geometry of the prototype. Used nuanced arbitrary paddings (e.g., `p-[22px]`, `text-[13px]`) where exacting precision overridden standard Tailwind increments.
- **Micro-Interactions**: Included detailed hover states, smooth drop-shadow transitions, input focus rings, and `active:scale` properties to deliver a premium user experience interacting natively with the browser.

## ✨ Core Features & Interactions
1. **Layout Shell Design**: Implemented a locked responsive Flexbox layout suppressing global scrolls `overflow-hidden`. The Side Navigation and App shell are fixed, ensuring that only the inner Knowledge Base lists scroll cleanly inside their container boundaries.
2. **Dynamic SVG Logo Construction**: Hand-coded purely via `<svg>` cubic-bezier paths to flawlessly imitate the intersecting looping ribbon logo aesthetic parsed from the Figma reference, ensuring absolutely crisp rendering across all screen resolutions.
3. **Empty vs. Populated Data Handling**: `KnowledgeBase.jsx` intelligently orchestrates UI presentation dynamically using the `hasData` switch, flawlessly swapping between 6-card grids and a large zero-state view.
4. **Slide-Out Form Drawer**: Activating the `+ Create New` trigger coordinates state change up to the parent layout (`App.jsx`). This elegantly animates a full-height `<CreateDrawer />` slide-over, accompanied by a rich semi-transparent backdrop blur masking (`bg-[#0F172A]/40 backdrop-blur-[1px]`).
5. **Reusable Form Inputs Abstraction**: Programmed a scalable `<InputField />` block modularized for generating robust forms. It dynamically morphs between generic `<input>`, expanded `<textarea>`, and rich `<select>` dropdowns based on prop flags, automatically handling red asterisk `*` injection for required data constraints.

## 🛠 Local Setup & Development Guide

**Prerequisite:** Ensure your local environment is running Node.js `>=v20` (Built locally conforming to Vite Node compatibility mapping).

1. Install module dependencies:
   ```bash
   npm install
   ```

2. Boot the high-speed local development server:
   ```bash
   npm run dev
   ```

3. Optimize for production deployment:
   ```bash
   npm run build
   ```
