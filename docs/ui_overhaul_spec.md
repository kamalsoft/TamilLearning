UI/UX Overhaul & Multi-Persona Learning Experience Specification

Objective

Redesign the application's UI/UX to make it highly motivating, visually impressive, and adaptable for a wide demographic—ranging from young kids (beginners) to industry experts (advanced learners).

Please analyze the current repository structure, identify the frontend framework/styling setup (e.g., React/Next.js, Tailwind CSS, Framer Motion), and implement the following architectural and design upgrades.

1. Adaptive Persona & Theme Engine (Kids to Experts)

Implement a dynamic Theme & Complexity Switcher (accessible via the top navigation bar and user profile) that transforms the UI's color palette, typography, and micro-copy based on the learner's selected mode:

Mode A: Explorer Mode (Kids & Beginners)

Vibe: Playful, encouraging, high-contrast, tactile, and gamified (inspired by Duolingo & Scratch).

Color Palette: Warm, vibrant, and energetic.

Primary: Sunny Amber (#F59E0B) & Electric Blue (#3B82F6)

Accents: Mint Green (#10B981), Coral Pink (#F43F5E)

Surface/Background: Soft Cream (#FFFBEB) or Crisp White with thick, playful borders (border-2 border-slate-900 with hard neo-brutalist shadows).

Typography: Rounded, friendly sans-serif headings (e.g., Fredoka, Nunito, or Quicksand).

Motivational Framing: "Quests," "XP Points," "Superpowers," and an animated mascot/companion widget giving positive reinforcement.

Mode B: Scholar Mode (Students & Intermediate)

Vibe: Clean, structured, modern SaaS, focused yet rewarding (inspired by Notion & Linear).

Color Palette: Balanced, trustworthy, and crisp.

Primary: Indigo (#4F46E5) & Teal (#0D9488)

Surface/Background: Cool Slate (#F8FAFC) with subtle glassmorphism cards.

Typography: Geometric sans-serif (e.g., Plus Jakarta Sans or Inter).

Motivational Framing: "Modules," "Skill Trees," "Streaks," and milestone progress bars.

Mode C: Architect Mode (Experts & Professionals)

Vibe: Sleek, dark-mode-first, high-density, minimalist, and distraction-free (inspired by Vercel, Raycast, & GitHub).

Color Palette: Deep, sophisticated dark tones with glowing accents.

Background: Obsidian (#09090B) & Charcoal (#18181B)

Borders: Subtle 1px hairline (#27272A)

Accents: Neon Cyan (#06B6D4) & Emerald (#10B981)

Typography: Crisp sans-serif paired with Monospace accents (e.g., JetBrains Mono) for metrics, tags, and code/technical concepts.

Motivational Framing: "Mastery Paths," "Competency Radar," "Certifications," and efficiency metrics.

2. Dynamic Layout Architecture (Multi-Layout Support)

Replace static, repetitive page structures with a flexible layout system that users can toggle or that adapts automatically to the content type:

The "Command Center" Dashboard (Bento Grid Layout):

Replace standard vertical lists with an interactive Bento Grid.

Hero Card: "Continue Learning" with an immediate 1-click resume button, visual progress ring, and estimated time remaining.

Momentum Widget: Daily streak flame/counter, weekly activity heatmap (GitHub-style contribution graph), and current XP/Rank.

Quick-Launch Tiles: Bite-sized 5-minute review challenges or daily brainteasers.

Interactive "Skill Tree / Journey Map" Layout:

Instead of a boring table of contents, create a visual node-based learning path (winding path for Explorer Mode, clean node graph for Architect Mode).

Show locked, active (pulsing glow), and completed (gold/emerald checkmark) nodes.

Immersive "Focus Studio" Layout (Lesson View):

Collapsible sidebar for curriculum navigation.

Split-screen or centered reading/interactive canvas with a sticky top progress bar.

Distraction-free toggle that hides all non-essential UI chrome during deep work.

3. High-Impact Animations & Micro-Interactions

Install and configure framer-motion (and canvas-confetti if applicable) to bring the interface to life without hurting performance:

Page & Card Transitions: Staggered fade-in and slide-up entrance animations (initial={{ opacity: 0, y: 15 }}) when loading dashboards or switching tabs.

Tactile Button States: Satisfying spring physics on hover and click (whileHover={{ scale: 1.02 }}, whileTap={{ scale: 0.97 }}).

Progress & XP Fluidity: Animated number counters (counting up when XP is earned) and smooth spring-animated progress bars.

Celebration Moments:

Trigger subtle particle bursts/confetti upon completing a lesson, hitting a streak milestone, or leveling up.

Interactive badge unlock modals with 3D-tilt hover effects.

Skeleton Loaders: Replace generic spinners with sleek, shimmering skeleton placeholders matching the exact layout geometry.

4. Psychological Motivation & Impression Mechanics

Build components designed to hook learners within the first 5 seconds and sustain long-term retention:

Dynamic Greeting & Goal Setting: Personalized hero banner adapting to time of day and learner status (e.g., "Ready to level up, [Name]? You're 2 lessons away from a 7-day streak!").

Visual Mastery & Badging: Create a dedicated Trophy/Achievement showcase with unlocked vs. silhouetted (mystery) badges to spark curiosity.

Immediate Feedback Loops: Interactive hover states on curriculum cards showing difficulty level, rewards/XP, and key takeaways before the user even clicks.

Execution Instructions for Claude Code

Audit: Inspect package.json and the current CSS/styling setup (e.g., tailwind.config.*, global CSS variables).

Design Tokens: Create a centralized theme configuration (e.g., src/styles/themes.css or Tailwind CSS variables) supporting data-theme="explorer" | "scholar" | "architect" so colors, border-radii, shadows, and fonts switch seamlessly without page reloads.

Component Refactor:

Build the ThemeSwitcher component and persist the user's choice in localStorage.

Refactor the main dashboard into the responsive Bento Grid layout.

Implement the Journey Map / Skill Tree component for course navigation.

Add framer-motion wrappers for smooth layout transitions and micro-interactions.

Verify: Ensure full responsiveness across mobile, tablet, and desktop, and verify that contrast ratios remain accessible across all three themes.