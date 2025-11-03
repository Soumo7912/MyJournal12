# MyJournal Design Guidelines

## Design Approach
**System:** Custom wellness-inspired design system, drawing from Day One's elegant journaling interface, Calm's soothing aesthetics, and Notion's clean content focus. This creates a personal, contemplative space that encourages reflection without distraction.

## Typography
- **Primary Font:** 'Inter' (Google Fonts) - Clean, readable, modern
- **Serif Accent:** 'Lora' (Google Fonts) - For entry titles and contemplative moments
- **Hierarchy:**
  - Page headers: Lora, 2xl (32px), semibold
  - Entry titles: Lora, xl (24px), medium
  - Body text: Inter, base (16px), normal, leading-relaxed
  - Metadata/timestamps: Inter, sm (14px), medium
  - UI labels: Inter, sm (14px), semibold, uppercase tracking-wide

## Layout System
**Spacing Primitives:** Use Tailwind units of 3, 4, 6, 8, 12, and 16 for consistent rhythm (p-4, mt-8, gap-6, etc.)

**Container Strategy:**
- App container: max-w-4xl centered for focused reading/writing experience
- Entry editor: max-w-3xl for optimal line length
- Sidebar navigation: w-64 (256px) fixed width
- Card grids: grid with gap-6

## Core Components

### Navigation
- **Top bar:** Fixed header with app name (left), user profile dropdown (right), height h-16, subtle bottom border
- **Optional sidebar:** For "View Journal" page with filters (date range, mood) and entry count statistics

### Homepage (Authenticated)
- Welcome message with user's name and current date
- Large "New Entry" card with soft shadow, rounded-xl corners, featuring quick-access mood selector
- Recent entries grid (2 columns on desktop, 1 on mobile) showing last 6 entries as preview cards
- Floating action button (bottom-right, fixed) for quick new entry access

### New Entry Page
- Full-width editor layout with generous padding (px-8 py-12)
- Title input: Large, borderless text field (text-2xl, Lora font)
- Date picker: Subtle, inline display with calendar icon
- Mood selector: Horizontal row of emoji buttons (😊 😐 😢 😡 😴 💪 🌟) with active state ring
- Text editor: Borderless textarea with generous line height (leading-loose), auto-growing
- Action bar: Fixed bottom bar with "Save Entry" (primary) and "Discard" (ghost) buttons

### View Journal Page
- Filter sidebar: Date range selector, mood filter chips, search bar
- Entry list: Vertical timeline layout with date dividers
- Entry cards: 
  - Mood emoji (large, top-left)
  - Title (Lora, semibold)
  - Date and time (small, muted)
  - Excerpt (first 120 characters, truncated)
  - Hover state lifts card slightly with enhanced shadow
  - Click expands to full entry view or navigates to detail page

### Individual Entry View
- Full entry display with edit/delete icons in top-right
- Large mood emoji header
- Title, date, full content with preserved formatting
- "Back to Journal" breadcrumb navigation

### Authentication Pages
- Centered card layout (max-w-md) on clean background
- Replit Auth integration buttons with proper branding
- Minimal, calming illustration or pattern background

## Form Elements
- **Input fields:** Rounded-lg borders, generous padding (px-4 py-3), focus ring-2
- **Buttons:** 
  - Primary: Rounded-lg, px-6 py-3, medium weight text
  - Secondary: Same size, ghost style with border
  - Icon buttons: Rounded-full, p-3, w-12 h-12
- **Mood emoji selector:** Large touch targets (w-14 h-14), interactive with subtle scale on press

## Cards & Containers
- Entry cards: Rounded-xl, shadow-sm, hover:shadow-md transition, padding p-6
- Dashboard widgets: Rounded-lg, subtle border, p-5
- Modal overlays: Rounded-2xl, max-w-lg, backdrop blur

## Data Visualization
- Mood calendar: Month view grid showing emoji for each entry day
- Mood distribution: Simple bar chart or emoji counts
- Streak counter: Badge with days count and celebration emoji

## Icons
**Library:** Heroicons (outline style) via CDN
- Common icons: Plus, Calendar, Search, Filter, Edit, Trash, ChevronLeft, User, LogOut

## Animations
**Minimal, purposeful motion:**
- Page transitions: Subtle fade-in (duration-200)
- Card hover: Gentle lift with shadow (transform translate-y-1)
- Button presses: Quick scale-95 feedback
- NO scroll animations, parallax, or distracting effects

## Responsive Behavior
- **Desktop (lg):** Two-column entry grids, sidebar visible
- **Tablet (md):** Single-column entries, collapsible sidebar
- **Mobile (base):** Stack all content, bottom tab navigation for main sections, FAB for new entry

## Images
**No hero images** - This is a web app focused on journaling functionality. Use:
- Calming abstract patterns as subtle page backgrounds (optional, low opacity)
- User avatar/profile photos only where relevant
- Keep interface content-focused and distraction-free

## Accessibility
- High contrast text ratios for all body content
- Keyboard navigation for all interactive elements
- Focus indicators visible on all inputs and buttons
- ARIA labels for mood emojis and icon-only buttons
- Consistent form field labels and error messages