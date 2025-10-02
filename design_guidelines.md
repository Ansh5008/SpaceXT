# NASA Solar Flare Monitor - Design Guidelines

## Design Approach: Material Design 3
**Rationale**: This utility-focused monitoring app requires clear data hierarchy, reliable interaction patterns, and professional aesthetics. Material Design 3 provides the perfect foundation with its emphasis on readability, dynamic color, and adaptive components ideal for scientific data visualization.

## Core Design Principles
1. **Data Clarity First**: Information hierarchy prioritizes flare classification and timing
2. **Space-Inspired Aesthetics**: Deep, cosmic color palette reflecting the astronomical theme
3. **Instant Recognition**: Critical X-class flares must be immediately identifiable
4. **Mobile-Optimized**: Touch-friendly targets, readable at arm's length, smooth scrolling

---

## Color Palette

### Dark Mode (Primary Theme)
- **Background**: 220 25% 8% (deep space blue-black)
- **Surface**: 220 20% 12% (elevated card surface)
- **Surface Variant**: 220 15% 16% (hover/active states)
- **Primary**: 195 85% 55% (electric blue - for active elements)
- **Secondary**: 270 70% 65% (cosmic purple - for accents)

### Alert Classification Colors
- **X-Class (Critical)**: 0 85% 58% (vibrant red)
- **M-Class (Major)**: 30 95% 55% (orange-red)
- **C-Class (Moderate)**: 45 90% 55% (amber)
- **B-Class (Minor)**: 200 70% 50% (cyan-blue)

### Supporting Colors
- **Success/Active**: 145 70% 45% (emerald green)
- **Text Primary**: 220 10% 95% (near white)
- **Text Secondary**: 220 10% 65% (muted gray)
- **Border/Divider**: 220 15% 20% (subtle lines)

---

## Typography

**Font Families** (via Google Fonts):
- **Headers**: 'Inter' - weights 600, 700
- **Body/Data**: 'Inter' - weights 400, 500
- **Monospace (timestamps/IDs)**: 'JetBrains Mono' - weight 400

**Scale**:
- Hero/Page Title: text-4xl (36px), font-bold
- Section Headers: text-2xl (24px), font-semibold
- Card Titles: text-lg (18px), font-medium
- Body Text: text-base (16px), font-normal
- Metadata/Timestamps: text-sm (14px), font-normal
- Labels: text-xs (12px), uppercase, tracking-wide

---

## Layout System

**Spacing Primitives**: Use Tailwind units of **2, 4, 6, 8, 12, 16** (e.g., p-4, gap-6, mb-8)

**Container Strategy**:
- Mobile: Full-width with px-4 padding
- Tablet+: max-w-7xl with mx-auto centering
- Cards: Consistent p-6 internal padding

**Grid Patterns**:
- Mobile: Single column stack
- Tablet (md:): 2-column grid for flare cards
- Desktop (lg:): 3-column grid with larger cards

---

## Component Library

### 1. App Shell
- **Header**: Fixed top bar with app title, live status indicator, notification bell icon
- **Navigation**: Bottom tab bar (mobile) with icons for Dashboard, Alerts, Settings
- **Status Bar**: Real-time "Last Updated" timestamp with refresh button

### 2. Flare Cards (List View)
- **Card Structure**: Rounded-2xl border with shadow-lg elevation
- **Classification Badge**: Top-right corner, colored circle with class letter
- **Content Layout**:
  - Large flare class (X1.2, M5.8, etc.) - text-2xl font-bold
  - Date/time - text-sm text-secondary with monospace
  - Peak intensity metric with icon
  - Location data (Active Region number)
- **Hover State**: Subtle lift (translate-y-1) with shadow increase
- **Tap Target**: Minimum 48px height for touch accessibility

### 3. Detail View (Modal/Page)
- **Hero Transition**: Smooth scale and position animation from card
- **Header**: Large classification with full timestamp
- **Data Grid**: 2-column key-value pairs showing:
  - Peak Time, Start Time, End Time
  - X-ray Class, Optical Class
  - Active Region, Location Coordinates
- **Visual Timeline**: Horizontal bar showing flare duration and peak
- **Action Bar**: Share button, bookmark toggle, close button

### 4. Alert/Notification Components
- **Critical Alert Banner**: Fixed top overlay for active X-class flares
  - Full-width, red background with white text
  - Pulsing animation on appearance
  - Dismiss button on right
- **Notification Cards**: In-app notification list showing alert history
- **Empty State**: "No active alerts" with icon and encouraging message

### 5. Loading States
- **Initial Load**: Centered spinner with "Fetching solar data..." message
- **Card Skeletons**: Shimmer effect matching card layout (3-4 placeholder cards)
- **Pull-to-Refresh**: Material Design circular progress indicator

### 6. Data Visualization
- **Activity Timeline**: 24-hour view showing flare frequency as vertical bars
- **Class Distribution**: Simple bar chart showing count by classification
- **Trend Indicator**: Arrow icon with percentage showing activity increase/decrease

---

## Animations & Transitions

**Entry Animations**:
- Cards: Stagger fade-in with slide-up (50ms delay between items)
- Page transitions: 300ms ease-in-out

**Micro-interactions**:
- Button press: Scale down to 0.95 with 100ms duration
- Toggle switches: Smooth slide with 200ms easing
- Notification badge: Bounce animation on new alert

**Loading**:
- Skeleton screens: Subtle shimmer effect (linear-gradient animation)
- Refresh: Rotate icon 360° during fetch

**Performance**: Keep animations under 300ms, use transform/opacity for GPU acceleration

---

## Images

### Hero Section
- **Large Hero Image**: NO - This is a utility app prioritizing data density
- **Background Pattern**: Subtle starfield texture (low opacity ~5%) on main background
- **Card Imagery**: Small NASA logo/badge in footer as trust indicator

### Icon Usage
- **Library**: Heroicons (via CDN) for consistent iconography
- **Key Icons**:
  - Solar/sun icon for flare classification
  - Bell icon for notifications
  - Refresh/sync icon for updates
  - Location pin for active regions
  - Clock for timestamps
  - Chart bar for statistics

---

## Accessibility

- **Touch Targets**: Minimum 44x44px for all interactive elements
- **Contrast**: WCAG AA compliant (4.5:1 for text, 3:1 for UI components)
- **Focus States**: 2px blue ring (primary color) on keyboard navigation
- **Screen Reader**: Semantic HTML with ARIA labels for dynamic content
- **Color Independence**: Never rely solely on color for critical information (use icons + text)

---

## Key Screens Layout

**Dashboard Screen**:
1. Header with app title + live status
2. Critical alert banner (conditional)
3. Quick stats row (Total flares today, Active regions)
4. Flare cards grid (scrollable)
5. Bottom navigation

**Alert History Screen**:
1. Filter tabs (All, X-Class, M-Class)
2. Chronological list of notification cards
3. Empty state if no alerts

**Settings Screen**:
1. Notification preferences toggle groups
2. Update frequency selector
3. Theme toggle (dark/light)
4. About section with API attribution

---

**Visual Essence**: Think "NASA mission control meets modern smartphone app" - authoritative scientific data presented with consumer-grade polish and zero friction.