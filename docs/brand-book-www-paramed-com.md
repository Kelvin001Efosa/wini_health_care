# ParaMed Brand Book

## 1. BRAND OVERVIEW

**1.1 Brand Story & Mission**  
ParaMed, founded in 1974, is Canada's largest home health care provider, serving over 120,000 clients with 12,000+ staff across provinces. It specializes in personalized in-home services like nursing, personal care, and respite for aging populations and families.  
Mission: Empower individuals to live better at home through compassionate, tailored care.  
Vision: Lead innovative home care to meet Canada's growing elderly needs with dignity and reliability.

**1.2 Core Values**  
- Compassion: Prioritizing empathetic, familiar caregiver-client matches for emotional support.  
- Personalization: Custom care plans addressing unique needs, from Alzheimer's to post-hospitalization.  
- Reliability: 50+ years of trusted service with 24/7 availability and licensed professionals.  
- Innovation: Expanding services like caregiver packages and workplace wellness programs.  
- Community: Supporting families via assessments, advisory councils, and local offices.

**1.3 Brand Positioning**  
Target: Families, seniors, and caregivers seeking in-home support in Canada (urban/rural, aging demographics).  
Unique Value Proposition: Comprehensive, nationwide home care from the largest provider, ensuring dignified, familiar support.  
Personality Traits: Trustworthy, Caring, Professional, Approachable, Empowering.

## 2. VISUAL IDENTITY

**2.1 Logo Usage**  
Primary: "ParaMed" wordmark in purple (hsl(279, 100%, 39%)), sans-serif (Mulish), horizontal layout; SVG preferred for scalability.  
Variations: Full color for headers; monochrome (white on dark, black on light); reversed (white) for overlays; favicon (icon-only "P" in purple, 32x32px).  
Minimum Size: Desktop 120px width, mobile 80px.  
Clear Space: Equal to logo height around all sides.  
Placement: Top-left header, footers; centered on heroes. Avoid stretching or recoloring.

**2.2 Color System**  
Primary: hsl(279, 100%, 39%) (vibrant purple, #8B00FF HEX) – CTAs, logos.  
Secondary/Accent: hsl(235, 73%, 29%) (dark blue, #1E3A8A HEX) – text, links, borders.  
Semantic: Success hsl(120, 100%, 40%) (inferred green for positives); Warning hsl(45, 100%, 55%) (orange); Error hsl(0, 100%, 40%) (red); Info hsl(235, 73%, 29%).  
Neutral/Grayscale: hsl(0, 0%, 100%) (white bg); hsl(0, 0%, 20%) (text); hsl(0, 0%, 94%) (light grays).  
Background: Light mode hsl(0, 0%, 100%); no dark mode evident.  
Hierarchy: 60% neutrals, 30% primary, 10% accents. WCAG AA compliant (4.5:1 contrast for text).

**2.3 Typography**  
Primary: Mulish Variable (CDN: Google Fonts), sans-serif fallback.  
Secondary: Same for UI (Mulish).  
Hierarchy (CSS):  
- H1: 74.676px, weight 700, lh 1.2, ls 0 (hero titles).  
- H2: 27.993px, weight 600, lh 1.3, ls 0 (sections).  
- H3-H6: Scale down 20-50% from H2.  
- Body: 21px, weight 400, lh 1.6, ls 0.  
- UI/Captions: 16px, weight 400, lh 1.5.  
Responsive: Desktop >1024px full sizes; Tablet 768-1024px 80%; Mobile <768px 70% (clamp via CSS).  
Loading: Preload Mulish; fallback system sans-serif.

**2.4 Iconography**  
Style: Outline (line icons from Icomoon font, e.g., chevron-right, umbrella).  
Sizes: 16px (small UI), 24px (nav/actions), 32px (features).  
Library: Custom Icomoon set (4 icons noted); SVG for scalability.  
Usage: Navigation (menu/close), actions (CTAs), status (play/pause video); pair with text, no standalone.

**2.5 Imagery & Media**  
Style: Warm, realistic photos of diverse caregivers/seniors in home settings; high-contrast, natural lighting.  
Aspect Ratios: Hero 16:9 video/images; cards 4:3; thumbnails 1:1.  
Formats: WebP preferred (compressed <100KB); JPG for photos, PNG for logos; lazy-load via data-src.  
Video: 16:9 MP4, autoplay/muted/loop on hero; no sound by default.  
Placeholders: Low-res blur-ups or skeletons for loading.

**2.6 Spacing & Grid System**  
Base Unit: 4px.  
Scale: 4px, 8px, 16px, 24px, 32px, 48px, 64px (multiples for margins/padding).  
Grid: 12-column, max-width 1200px container; gutters 24px.  
Breakpoints: Mobile <768px (stacked), Tablet 768-1024px (3-col), Desktop >1024px (fluid).

## 3. UI COMPONENTS

**3.1 Navigation Components**  
Header: Static top navbar with alert bar, logo left, mega-dropdown for services (6 tabs: Help at Home, etc.), right CTAs (Find Office, Assessment). Mobile: Slideout hamburger menu.  
Menu Styles: Primary (services mega with images/CTAs), Secondary (simple links: Careers). Breadcrumbs: None evident.  
Footer: 4-column grid; services left, links center, CTAs/images right, social/search bottom.

**3.2 Buttons & CTAs**  
Primary: Blue bg hsl(235, 73%, 29%), white text, 4px radius, chevron icon; sizes sm (32px h), md (40px).  
Secondary: Outline blue border, white text on primary bg. Tertiary: Text links (underline on hover).  
States: Default solid; Hover: Darken 10%, scale 1.05; Active: Shadow inset; Disabled: Opacity 0.5; Loading: Spinner.  
Icon Buttons: Chevron-right for nav. Groups: Horizontal in headers. Links: Blue underline hover.

**3.3 Form Elements**  
Inputs: White bg, dark text hsl(0,0%,20%), blue border 1px, 4px radius, inset shadow.  
Selects: Dropdowns with scroll (provinces/cities).  
Checkboxes/Radios: Standard, blue checked state. Toggles: None.  
Validation: Error red border/text; Success green. Labels: Above, bold; Placeholders: Gray; Helpers: Below.  
File Upload: None evident; use standard input.

**3.4 Feedback Components**  
Alerts: Top bar (hiring events) – blue bg, close icon.  
Toasts: None; use modals for notifications.  
Modals: None in HTML; infer for assessments.  
Loading: Spinners (video controls), skeletons for images. Tooltips: None.  
Empty States: "No results" in location search.

**3.5 Content Components**  
Cards: Mega-menu CTAs (image + text + link); Blog previews (image + title + read more).  
Tables: None. Lists: Unordered in menus/services (bullets off).  
Badges: None. Avatars: Staff images (e.g., Katarina).  
Accordions: Mobile sub-menus. Tabs: Mega-menu parents (Help at Home, etc.).

## 4. INTERACTION & BEHAVIOR

**4.1 Interactive States**  
Hover: Links/buttons darken 10%, cursor pointer; images scale 1.02.  
Focus: Blue outline 2px for accessibility (keyboard nav).  
Active: Inset shadow 1px, scale 0.98.  
Disabled: Grayscale, no pointer.  
Loading: Overlay spinner, opacity 0.7.

**4.2 Animations & Transitions**  
Timing: 200-300ms ease-in-out (cubic-bezier(0.25,0.46,0.45,0.94)) for hovers/transitions.  
Easing: Smooth for fades/slides.  
Micro-Interactions: WOW fadeIn (2s delay) on scroll; button clicks ripple.  
Page: Smooth scroll; hero video autoplay/pause.  
Principles: Use for engagement (e.g., hero fade); avoid excess (reduce motion for accessibility via prefers-reduced-motion).
