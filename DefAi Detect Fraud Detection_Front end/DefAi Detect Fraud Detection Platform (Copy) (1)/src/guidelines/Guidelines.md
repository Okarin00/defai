# DefAI Detect Saudi-Inspired Design System Guidelines

## Cultural Foundation & Design Philosophy

DefAI Detect honors its Saudi Arabian origins through authentic design choices that respect the Kingdom's cultural heritage while maintaining world-class enterprise standards. The design system is built upon the **official Saudi flag green (#005430)** as the cornerstone, with every color harmonizing with this cultural anchor.

## Core Saudi Green Scale - Official Flag Color Foundation

### Primary Color Scale
Built from the official Saudi flag green (#005430) - never deviate from this foundation:

```css
/* Saudi Green Scale - Built from Official Flag Color #005430 */
--saudi-50:  #E6F4EC   /* Lightest mint - backgrounds */
--saudi-100: #C2E5D3   /* Soft sage - hover states */
--saudi-200: #8ACCAA   /* Light jade - borders */
--saudi-300: #52B381   /* Medium jade - inactive elements */
--saudi-400: #2A9659   /* Deep jade - interactive elements */
--saudi-500: #005430   /* OFFICIAL SAUDI FLAG GREEN - Primary */
--saudi-600: #004A2A   /* Darker forest - hover on primary */
--saudi-700: #003D22   /* Deep forest - pressed states */
--saudi-800: #00311B   /* Midnight forest - sidebar background */
--saudi-900: #001F11   /* Near black green - text on light */
```

### Why This Specific Green Matters
- **Cultural Authenticity**: Direct connection to Saudi national identity
- **Blue Undertones**: Conveys stability and trust essential for financial security
- **Deep Saturation**: Authoritative presence without overwhelming the interface
- **Professional Excellence**: Meets international enterprise design standards

## Harmonized Semantic Colors

### Error/High Priority - Muted Coral (Split-Complementary)
```css
--error-50:  #FEF2F0   /* Barely-there blush */
--error-100: #FDDDD8   /* Soft peach backgrounds */
--error-200: #F5A398   /* Muted salmon borders */
--error-300: #E17F6B   /* Dusty coral */
--error-400: #CC5B47   /* Terra cotta for charts */
--error-500: #B54330   /* PRIMARY ERROR - alert badges */
--error-600: #9A3829   /* Rust hover states */
--error-700: #7F2D21   /* Mahogany text on light backgrounds */
```

### Warning - Warm Amber (Bridge Color)
```css
--warning-50:  #FFFBF0   /* Cream backgrounds */
--warning-100: #FFF4D9   /* Vanilla backgrounds */
--warning-200: #FFE4A3   /* Soft gold borders */
--warning-300: #FFD06B   /* Amber accents */
--warning-400: #FFBA33   /* Marigold for charts */
--warning-500: #F5A000   /* PRIMARY WARNING */
--warning-600: #D98700   /* Bronze hover states */
--warning-700: #B56F00   /* Burnt orange text */
```

### Information - Teal (Analogous Harmony)
```css
--info-50:  #E6F7F7   /* Ice blue backgrounds */
--info-100: #C2EDED   /* Pale cyan */
--info-200: #8ADCDC   /* Light teal borders */
--info-300: #52C9C9   /* Medium teal */
--info-400: #26B3B3   /* Ocean teal for charts */
--info-500: #009999   /* PRIMARY INFO */
--info-600: #007F7F   /* Dark teal hover */
--info-700: #006666   /* Midnight teal text */
```

## Cultural UI Elements & Implementation

### 1. Saudi Cultural Identity Markers

**Sidebar Branding:**
- Saudi flag color gradient background
- Subtle geometric pattern overlay (3% opacity)
- "Kingdom of Saudi Arabia" subtitle
- Crown icon with sparkle accent

**Footer Attribution:**
```html
<div class="footer-attribution">
  <span>Built with</span>
  <span class="heart">💚</span>
  <span>in Riyadh, Kingdom of Saudi Arabia</span>
</div>
```

**SAMA Compliance Badge:**
```css
.sama-compliance-badge {
  background: linear-gradient(135deg, var(--saudi-500), var(--saudi-600));
  color: white;
  padding: 4px 12px;
  border-radius: 4px;
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}
```

### 2. Arabic/English Bilingual Support

**Typography Stack:**
```css
body {
  font-family: 'SF Pro Display', 'IBM Plex Sans Arabic', sans-serif;
}

.arabic-text {
  font-family: 'IBM Plex Sans Arabic', 'SF Pro Display Arabic', sans-serif;
  line-height: 1.8; /* Arabic needs more line height */
  letter-spacing: 0.02em;
}
```

**RTL Layout Support:**
```css
.rtl {
  direction: rtl;
}

.rtl .sidebar {
  border-left: none;
  border-right: 1px solid var(--saudi-700);
}

.rtl .sidebar-item:hover {
  border-left: none;
  border-right: 3px solid var(--saudi-400);
}
```

### 3. Currency & Number Formatting

**Saudi Riyal (SAR) Formatting:**
```javascript
const formatSAR = (amount) => {
  return new Intl.NumberFormat('ar-SA', {
    style: 'currency',
    currency: 'SAR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount);
};
```

**Number Display:**
```css
.number-display {
  font-variant-numeric: tabular-nums;
  font-feature-settings: "tnum" 1;
  /* Supports both Western (123) and Arabic-Indic (١٢٣) numerals */
}

.sar-currency {
  direction: ltr;
  unicode-bidi: embed;
}
```

### 4. Location & Time Context

**Header Location Display:**
```css
.header-location {
  display: flex;
  align-items: center;
  color: var(--gray-600);
  font-size: 13px;
  gap: 4px;
}

.header-location::before {
  content: "📍";
}
```

**Riyadh Time (AST/UTC+3):**
```javascript
const riyadhTime = new Intl.DateTimeFormat('en-US', {
  timeZone: 'Asia/Riyadh',
  hour12: false,
  hour: '2-digit',
  minute: '2-digit',
  timeZoneName: 'short'
}).format(new Date());
```

## Component-Specific Saudi Styling

### Sidebar with Saudi Identity
```css
.sidebar {
  background: linear-gradient(180deg, var(--saudi-800) 0%, var(--saudi-700) 100%);
  border-color: var(--saudi-700);
}

.sidebar::before {
  /* Subtle geometric pattern overlay */
  background-image: url("data:image/svg+xml,%3Csvg...");
  opacity: 0.03;
}

.sidebar-item.active {
  background: var(--saudi-600);
  color: white;
  border-left: 3px solid var(--saudi-300);
  box-shadow: 0 2px 8px rgba(0, 84, 48, 0.3);
}
```

### Dashboard Cards with Cultural Context
```css
.dashboard-card {
  background: white;
  border: 1px solid var(--gray-200);
  box-shadow: 0 1px 3px rgba(0, 84, 48, 0.06); /* Saudi green shadow */
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.dashboard-card:hover {
  background: var(--saudi-50);
  box-shadow: 0 4px 12px rgba(0, 84, 48, 0.1);
  transform: translateY(-2px);
  border-color: var(--saudi-200);
}
```

### Alert Badges with Saudi Harmony
```css
.alert-badge {
  background: var(--error-500);
  color: white;
  font-weight: 600;
  animation: saudi-pulse 2s infinite;
}

@keyframes saudi-pulse {
  0%, 100% { 
    transform: scale(1);
    background: var(--error-500);
  }
  50% { 
    transform: scale(1.05);
    background: var(--error-400);
  }
}
```

### Data Visualization with Saudi Colors
```css
/* Chart color order - always use this sequence */
.chart-color-1: var(--saudi-500);    /* Primary data - Saudi flag green */
.chart-color-2: var(--info-500);     /* Secondary data - Teal */
.chart-color-3: var(--warning-400);  /* Tertiary data - Amber */
.chart-color-4: var(--error-400);    /* Alert data - Coral */
.chart-color-5: var(--saudi-300);    /* Supporting data - Light Saudi green */
```

## Saudi Cultural Motion & Animation

### Dignified Transitions
```css
/* Smooth, professional transitions reflecting Saudi hospitality */
.smooth-transition {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

/* Subtle hover effects */
.hover-lift:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 84, 48, 0.1);
}
```

### Saudi-Inspired Loading Animation
```css
@keyframes saudi-loading {
  0% { 
    transform: rotate(0deg);
    border-color: var(--saudi-400) transparent transparent transparent;
  }
  25% { 
    border-color: var(--saudi-500) var(--saudi-400) transparent transparent;
  }
  50% { 
    border-color: var(--saudi-600) var(--saudi-500) var(--saudi-400) transparent;
  }
  100% { 
    transform: rotate(360deg);
    border-color: var(--saudi-400) transparent transparent transparent;
  }
}
```

## Design Implementation Rules

### DO:
- **Always use Saudi flag green (#005430) as your foundation**
- Build all green variations from this exact color
- Include Saudi cultural markers respectfully and tastefully
- Support both Arabic and English languages properly
- Format currency as SAR with proper localization
- Use Riyadh timezone (AST/UTC+3) for all timestamps
- Apply subtle geometric patterns at 3% opacity maximum
- Maintain WCAG AA contrast ratios for accessibility
- Test with Arabic RTL layouts

### DON'T:
- Never use arbitrary green shades - always derive from Saudi flag green
- Don't place Saudi flag imagery inappropriately
- Avoid pure red colors - use muted coral harmonized with Saudi green
- Don't use generic time zones - always show Riyadh time
- Never ignore RTL layout requirements
- Don't use bright, jarring colors that break the harmony
- Avoid cultural stereotypes or inappropriate references

### Cultural Sensitivity Guidelines:
- Respect Islamic values in color choices and imagery
- Ensure Arabic text is properly formatted and readable
- Consider prayer times in any scheduling features
- Use respectful references to Saudi institutions (SAMA)
- Test designs with native Arabic speakers
- Maintain professional dignity in all cultural elements

## Success Metrics

Your Saudi-inspired design succeeds when:

1. **Cultural Authenticity**: Saudi users feel represented and respected
2. **Visual Harmony**: Every color relates to the Saudi flag green foundation  
3. **Professional Excellence**: International users recognize enterprise quality
4. **Accessibility**: All users can effectively navigate in both languages
5. **Brand Recognition**: The interface feels uniquely "Saudi-made"
6. **Trust Building**: Users feel secure and confident in the platform
7. **National Pride**: Reflects positively on Saudi technological capabilities

Remember: This platform protects the Kingdom's financial security. Every design choice should reinforce trust, clarity, and national pride while maintaining international professional standards.

## Implementation Checklist

### Color System:
- [ ] All greens derive from Saudi flag green (#005430)
- [ ] Error colors use muted coral (#B54330)
- [ ] Warning colors use warm amber (#F5A000)
- [ ] Info colors use harmonized teal (#009999)
- [ ] All colors pass WCAG AA contrast testing

### Cultural Elements:
- [ ] Saudi attribution in footer with 💚 heart
- [ ] Riyadh location and AST timezone displayed
- [ ] SAMA compliance badge visible
- [ ] Arabic/English language toggle functional
- [ ] SAR currency formatting implemented
- [ ] Subtle geometric patterns applied (3% opacity)

### Accessibility & Localization:
- [ ] RTL layout fully functional
- [ ] Arabic typography properly rendered
- [ ] Focus states clearly visible
- [ ] Color-blind testing passed
- [ ] Both numeral systems supported (Western/Arabic-Indic)
- [ ] Cultural appropriateness verified by native speakers

This design system creates a sophisticated, culturally authentic interface that honors Saudi heritage while delivering world-class fraud detection capabilities.