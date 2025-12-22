# ResQ Ambulance Dispatch System - Design Guidelines

## Design Approach

**System Selected:** Material Design principles adapted for dashboard applications
**Rationale:** This is a utility-focused, data-heavy emergency dispatch tool requiring clarity, efficiency, and quick learnability. As a beginner-friendly implementation, we'll use straightforward layouts with clear visual hierarchy.

## Typography

**Font Family:**
- Primary: Inter (Google Fonts) for all UI text
- Use single font family throughout for simplicity

**Hierarchy:**
- Page Titles: text-2xl font-bold
- Section Headers: text-lg font-semibold  
- Card Titles: text-base font-medium
- Body Text: text-sm font-normal
- Small Labels: text-xs

## Layout System

**Spacing Primitives:** Use Tailwind units of 2, 4, 6, and 8 consistently
- Component padding: p-4 or p-6
- Section margins: mb-6 or mb-8
- Grid gaps: gap-4 or gap-6
- Form field spacing: space-y-4

**Container Structure:**
- Main layout: Sidebar (w-64) + Content area (flex-1)
- Dashboard grid: 3-column layout (grid-cols-3) for KPI cards
- Map page: Full-width with collapsible side panel (w-96)
- Tables: Full-width within content area with max-w-7xl

## Component Library

### Navigation
- **Sidebar:** Fixed left sidebar with vertical navigation links, each with icon + label
- **Active state:** Left border accent (border-l-4) on current page
- **Logo area:** Top of sidebar (h-16) with app name and simple icon

### Dashboard Components
- **KPI Cards:** Rounded cards (rounded-lg) with shadow-sm, displaying metric name, large number, and small trend indicator
- **Activity Feed:** Bordered list items with timestamp, action description, and small status badge
- **Simple bar charts:** Using basic colored bars with labels

### Map Interface
- **Map Container:** Full viewport height minus header (h-[calc(100vh-4rem)])
- **Ambulance Markers:** Colored dots with vehicle ID label, rotate icon based on heading
- **Incident Markers:** Pulsing circles with severity color coding (red=critical, yellow=moderate, green=minor)
- **Info Popups:** White card overlays with title, details list, and action button
- **Side Panel:** Slide-out from right with incident details and ambulance assignment form

### Data Tables
- **Fleet Table:** Striped rows (even:bg-gray-50), sortable headers with simple arrow icons
- **Status Badges:** Rounded pills (rounded-full px-3 py-1 text-xs) with distinct background per status
- **Action buttons:** Small icon buttons in last column

### Forms
- **Input Fields:** Standard bordered inputs (border-gray-300 rounded-md) with labels above
- **Select Dropdowns:** Native-styled selects with consistent height (h-10)
- **Severity Selector:** Radio buttons with color-coded labels
- **Submit Buttons:** Primary action button (full-width or right-aligned)

### Status Indicators
- **Available:** Green badge/dot
- **Busy/En route:** Blue badge/dot  
- **Maintenance:** Gray badge/dot
- **Critical Incident:** Red pulsing indicator

## Color Strategy (Functional Only)

While specific color values will be defined later, establish these functional color categories:
- **Status Success** (Available, Completed)
- **Status Warning** (Moderate incidents, Maintenance)
- **Status Danger** (Critical incidents, Offline)
- **Status Info** (En route, Assigned)
- **Primary Action** (Buttons, links, active states)
- **Neutral Background** (Cards, table rows, panels)

## Page-Specific Layouts

### Dashboard (/)
- 3-column KPI cards at top (grid-cols-1 md:grid-cols-3 gap-6)
- 2-column below: Activity feed (left, 2/3 width) + Performance chart (right, 1/3 width)
- Simple padding throughout (p-6)

### Dispatch Map (/map)
- Full-width map container
- Floating filter buttons in top-right (absolute positioning with m-4)
- Collapsible incident panel slides from right (fixed position, w-96, shadow-xl)
- Assignment form within panel with ambulance list and ETA calculation

### Fleet Management (/fleet)
- Header with "Add Ambulance" button (top-right)
- Full-width sortable table below
- Status filter tabs above table
- Each row shows: ID, Call Sign, Status badge, Equipment list, Last location, Actions

### Incident History (/incidents)
- Date range filter at top
- Card-based list layout with severity badges
- Each card: Title, timestamp, assigned ambulance, status, duration
- Click to expand for full details

## Visual Principles

**Simplicity First:** Clean, uncluttered interfaces with generous whitespace
**Functional Design:** Every element serves a clear purpose—no decorative elements
**Consistent Patterns:** Reuse same card style, button treatment, and spacing throughout
**Clear Hierarchy:** Size and weight create obvious information priority
**Accessibility:** High contrast text, clear labels, keyboard navigable

**No Complex Interactions:** Avoid hover animations, transitions, or elaborate micro-interactions. Keep it straightforward with simple click actions and instant feedback.

## Images

**No hero images** - This is a functional dashboard application, not a marketing site. All visual content is data-driven (maps, charts, status indicators).