# 🎵 Song Akinator - Next Generation Music Guessing Game

A cinematic, futuristic AI-powered music guessing experience that reads your mind through intelligent questions.

## Features

✨ **Immersive Cinematic Design**
- Deep space black (#070707) with neon purple, electric blue, and glowing pink accents
- Glassmorphism panels with neon glow borders
- Animated particle backgrounds
- Smooth cinematic transitions and ripple hover effects

🎮 **Interactive AI Console Interface**
- Futuristic quiz interface with glowing answer buttons
- Music waveform visualizer responding to cursor
- Real-time progress tracking with confidence meters
- Dramatic song reveal animations

🌌 **Immersive Journey**
- **Home Page**: Hero section with animated particles and floating stat cards
- **How It Works**: Step-by-step guide with animated cards explaining the process
- **Play Page**: AI console with 15 intelligent questions and music visualizer
- **Results Page**: Dramatic reveal of predicted song with confidence percentage
- **Gallery**: Collection of all successfully guessed songs with achievements

## Technology Stack

- **Framework**: Next.js 16 with App Router
- **Styling**: Tailwind CSS v4 with custom animations
- **Animations**: GSAP for smooth transitions
- **3D Graphics**: Three.js for particle effects
- **Canvas**: Custom music visualizer with WebGL
- **UI Components**: shadcn/ui components

## Getting Started

### Installation

```bash
npm install
# or
pnpm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the site.

## Project Structure

```
/app
  ├── page.tsx                 # Home page with hero section
  ├── how-it-works/page.tsx   # How It Works guide
  ├── play/page.tsx           # Main quiz interface
  ├── gallery/page.tsx        # Gallery of guessed songs
  └── layout.tsx              # Root layout

/components
  ├── navigation.tsx          # Futuristic navbar
  ├── particle-background.tsx # Animated particle system
  ├── music-visualizer.tsx    # Music waveform visualizer
  └── three-intro.tsx         # Three.js animations

/lib
  └── quiz-context.tsx        # Quiz state management

/public
  └── assets                  # Images and icons
```

## Design System

### Color Palette
- **Deep Space Black**: #070707
- **Neon Purple**: #b624ff
- **Electric Cyan**: #00d9ff
- **Glowing Pink**: #ff006e
- **Electric Blue**: #0099ff

### Animations
- `pulse-glow`: Pulsing glow effect
- `float`: Floating animation
- `particle-float`: Particle movement
- `gradient-shift`: Animated gradients
- `shimmer`: Shimmer effect

## Features Highlights

🔮 **Neural Intelligence**: Advanced ML algorithms simulate song prediction
⚡ **Real-time Adaptation**: Each answer refines predictions
🎨 **Premium Aesthetics**: Award-winning Awwwards-inspired design
🌀 **Smooth Motion**: Cinematic transitions and micro-interactions
📱 **Fully Responsive**: Mobile-first design that works everywhere

## Deploy

Deploy easily with Vercel:

```bash
npm run build
```

Or use the Vercel CLI:

```bash
vercel
```

## Performance

- Optimized canvas rendering for smooth 60fps animations
- Lazy loading of components
- Efficient particle system management
- Minimal bundle size with code splitting

## License

MIT

---

**Made with ✨ and 🎵**
