# AI Crop Recommendation System - Design Guidelines

## Design Approach: Reference-Based (Agricultural Tech Focus)
Drawing inspiration from modern agricultural platforms like Climate FieldView, FarmLogs, and precision agriculture dashboards, combined with accessibility principles for rural users with varying digital literacy levels.

## Core Design Elements

### A. Color Palette
**Primary Colors:**
- Brand Green: 142 69% 45% (agricultural, growth, sustainability)
- Earth Brown: 25 35% 35% (soil, stability, farming heritage)

**Supporting Colors:**
- Sky Blue: 210 100% 85% (weather, water, openness)
- Warning Orange: 35 100% 55% (alerts, disease notifications)
- Success Green: 120 60% 40% (healthy crops, positive results)

**Dark Mode:**
- Background: 220 13% 8%
- Surface: 220 10% 12%
- Text: 0 0% 95%

### B. Typography
- **Primary Font:** Inter (clean, readable for data-heavy interfaces)
- **Secondary Font:** Roboto (mobile-optimized, multilingual support)
- **Hierarchy:** Large headers (32px), section titles (24px), body text (16px), captions (14px)

### C. Layout System
**Spacing Units:** Tailwind units of 2, 4, 6, and 8 (p-2, m-4, h-6, gap-8)
- Consistent 24px (6 units) spacing between major sections
- 16px (4 units) for component internal spacing
- 8px (2 units) for tight element spacing

### D. Component Library

**Navigation:**
- Sticky top navigation with farm logo/name
- Mobile-first hamburger menu with clear iconography
- Breadcrumb navigation for multi-step processes

**Data Displays:**
- Card-based layout for recommendations and reports
- Weather widgets with visual icons and color-coded alerts
- Progress indicators for sync status and ML model confidence
- Data tables with sortable columns for farm records

**Forms:**
- Large touch targets (minimum 44px) for mobile usability
- Voice input buttons integrated into text fields
- Image upload areas with camera integration hints
- Multi-step forms with clear progress indicators

**Dashboard Elements:**
- Status indicators for offline/online connectivity
- Quick action tiles for common farmer tasks
- Summary cards showing key metrics and recommendations
- Alert banners for urgent disease or weather warnings

**Overlays:**
- Modal dialogs for detailed crop information
- Bottom sheets for mobile-optimized selection menus
- Toast notifications for sync status and confirmations

### E. Animations
Minimal, purposeful animations only:
- Subtle loading states for AI processing
- Smooth transitions between form steps
- Gentle pulse for connectivity status indicators

## Mobile-First Considerations
- Large, thumb-friendly buttons and form controls
- Simplified navigation optimized for one-handed use
- Generous spacing between interactive elements
- High contrast text for outdoor visibility
- Offline state clearly communicated with visual indicators

## Accessibility & Multilingual Support
- Voice input integration prominently displayed
- Text-to-speech controls for illiterate users
- Language switcher in header
- Icon-heavy navigation for universal understanding
- High contrast mode toggle for varying light conditions

## Images
- **Hero Section:** Large banner image showing diverse crops/farmers using technology (conveys inclusivity and modern farming)
- **Feature Cards:** Small icons representing weather, soil, disease detection, and market trends
- **Dashboard:** Crop/plant thumbnails in recommendation cards
- **User Profiles:** Optional farmer photo uploads with default avatars

The design prioritizes functionality and accessibility while maintaining a modern, trustworthy appearance that respects traditional farming culture.