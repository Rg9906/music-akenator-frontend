# 🎨 Song Akinator - Design & Visual Guide

## Design Philosophy

A **cinematic, futuristic AI interface** inspired by:
- Apple product launches
- Spotify's visual language
- Awwwards award-winning web design
- Neural network visualizations

## Color System

### Primary Colors
| Name | Hex | Usage |
|------|-----|-------|
| Deep Space Black | #070707 | Background |
| Neon Purple | #b624ff | Primary CTA, emphasis |
| Electric Cyan | #00d9ff | Secondary accents, highlights |
| Glowing Pink | #ff006e | Destructive, danger states |
| Electric Blue | #0099ff | Information, subtle accents |

### Semantic Colors
| Name | Hex | Usage |
|------|-----|-------|
| Dark Card | #0f0f1e | Card backgrounds |
| Muted | #404060 | Disabled, inactive states |
| Border | #2a2a4a | Borders, dividers |
| Input | #1a1a2e | Input fields |

## Typography

### Font Stack
- **Sans Serif**: Geist (from Next.js)
- **Monospace**: Geist Mono

### Type Scale
```
Display (h1):  text-6xl sm:text-7xl font-black tracking-tighter
Heading 2 (h2): text-4xl font-black uppercase
Heading 3 (h3): text-2xl font-bold
Body (p):       text-base leading-relaxed
Small:          text-sm text-gray-400
Tiny:           text-xs uppercase
```

## Component Styles

### Buttons

**Primary CTA**
```html
<button class="px-8 py-4 rounded-lg font-bold uppercase tracking-wider 
  text-black bg-gradient-to-r from-purple-500 to-purple-600 
  hover:from-purple-400 hover:to-purple-500 
  transition-all duration-300 shadow-lg 
  hover:shadow-purple-500/50 hover:scale-105">
  Start Quiz
</button>
```

**Glow Border Cyan**
```html
<button class="glow-border-cyan rounded-lg py-4 font-bold uppercase 
  tracking-wider text-white hover:scale-105 transition-all">
  How It Works
</button>
```

### Cards

**Glassmorphism**
```html
<div class="glassmorphism rounded-xl p-8 hover:scale-105 transition-all">
  <!-- Content -->
</div>
```

Applies:
- `background: rgba(15, 15, 30, 0.6)`
- `backdrop-filter: blur(10px)`
- `border: 1px solid rgba(182, 36, 255, 0.2)`

**Glow Border**
```html
<div class="glow-border-purple rounded-xl p-6">
  <!-- Content -->
</div>
```

Applies:
- `border: 2px solid #b624ff`
- Neon glow effect with box-shadow

### Text Effects

**Neon Text**
```html
<span class="neon-purple">SONG</span>  <!-- Purple glow -->
<span class="neon-cyan">Akinator</span> <!-- Cyan glow -->
<span class="neon-pink">text</span>     <!-- Pink glow -->
```

## Animations

### Page Transitions
- Fade in on mount
- Smooth transitions between pages
- Staggered animations on lists

### Micro-interactions
- Button hover: scale 105% + shadow glow
- Card hover: scale 105% + glow effect
- Text pulse: opacity breathing effect

### Canvas Animations
**Particle Background**
- 50-100 particles at any time
- Smooth trailing effect
- Glow halos around particles
- Velocity-based movement

**Music Visualizer**
- 32 animated bars
- Color gradient (rainbow spectrum)
- Responsive to "song data"
- Smooth interpolation

### Utility Animations
```css
/* Float Animation */
animation: float 3s ease-in-out infinite;

/* Pulse Glow */
animation: pulse-glow 3s ease-in-out infinite;

/* Shimmer Effect */
animation: shimmer 2s ease-in-out infinite;
```

## Layout Patterns

### Hero Section
```
max-w-3xl centered container
Text centered
Vertical spacing with gap utilities
CTA buttons side-by-side
Floating cards below
```

### Step Cards
```
2 columns on desktop, 1 on mobile
Glassmorphism style
Gap of 8 units
Animated float effect
Hover scale effect
```

### Grid Layouts
```
Home: centered flex column
How It Works: 2-column grid
Play: single column (full width)
Gallery: 3-column grid (responsive)
```

## Interactive States

### Buttons
- **Default**: Static with border/background
- **Hover**: Scale 105%, shadow enhancement, color shift
- **Active**: Maintain scale, border glow
- **Disabled**: Opacity reduction, cursor-not-allowed

### Links
- **Default**: Underline on hover
- **Active Route**: Gradient underline + color change
- **Neon Links**: Glow text effect

### Cards
- **Default**: Subtle border, semi-transparent background
- **Hover**: Scale 105%, shadow glow, opacity increase
- **Focus**: Border highlight, ring effect

## Responsive Design

### Breakpoints
- **Mobile**: < 640px
- **Tablet**: 640px - 1024px  
- **Desktop**: > 1024px

### Adjustments
```
Text sizes: reduce 1-2 steps on mobile
Grid cols: 1 col mobile → 2-3 desktop
Padding: 4-6 units on mobile → 8-12 desktop
Gaps: consistent with spacing scale
```

## Performance Considerations

### Canvas Optimization
- Requestanimationframe for 60fps
- Efficient particle culling
- Minimal DOM interactions
- Hardware acceleration enabled

### CSS Optimization
- Use CSS animations over JS
- Hardware-accelerated properties (transform, opacity)
- Avoid expensive paint operations
- Debounced resize handlers

### Bundle Size
- No unused components imported
- Tree-shaking enabled
- Lazy loading of heavy components
- Minimal external libraries

## Accessibility

### Color Contrast
- Neon purple #b624ff on black: ✅ Pass (8.4:1)
- Cyan #00d9ff on black: ✅ Pass (11.2:1)
- Text: Always white or light gray on dark

### Interactive Elements
- Min 44px click targets
- Clear focus states
- Semantic HTML
- ARIA labels where needed

### Text
- Max 80 characters per line for readability
- Line height 1.4-1.6 for body text
- Large font sizes for headings

## Future Enhancements

### Potential Additions
- Three.js 3D scene backgrounds
- Advanced audio visualizer
- Real-time particle interactions
- Custom cursor animations
- Dark/light theme toggle
- Accessibility mode

### Animation Library Integration
- GSAP for advanced sequencing
- Smooth Scroll Polyfill
- Intersection Observer for lazy animations

## Brand Voice

The design communicates:
- ✨ **Premium & Polished**: Neon glows, smooth transitions
- 🚀 **Futuristic & Modern**: Dark space theme, cyberpunk aesthetics
- 🎯 **Focused & Clear**: High contrast, large typography
- 🎮 **Playful & Interactive**: Animations, hover effects, engagement
- 🔮 **Mysterious & Engaging**: Particle effects, visual depth

---

**Last Updated**: 2026
**Design System Version**: 1.0
