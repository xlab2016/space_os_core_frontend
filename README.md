# SpaceOS Frontend

A modern, interactive frontend interface for the SpaceOS Core consciousness processing engine. Built with Next.js 15, React 18, and TypeScript.

## Features

### 🎬 Animated Splash Screen
- Beautiful Jupiter-themed background with AGI computer grid overlay
- Animated concentric circles and floating particles
- Smooth loading progress indicator

### 🧠 Consciousness Flow Monitoring
- Real-time I-point movement visualization along the consciousness axis
- Track position between Deterministic (-1.0), Balanced (0.0), and Entropic (+1.0) regions
- Historical movement charts
- Start/stop consciousness flow sessions

### 🔄 Perception Process Management
- Submit perceptions (text, image, audio, sensor data) to the backend
- View detailed processing results including:
  - Generated subjective states (valence, arousal, intensity)
  - Thoughts with confidence scores
  - Proposed solutions
  - Deterministic keys for reproducibility
- Real-time state visualization with interactive charts

### 📊 Detailed Visualizations
- **State Charts**: Track valence, arousal, and intensity over time
- **I-Point History**: Monitor consciousness axis position changes
- **Entropy Distribution**: View random noise samples and quality metrics
- Interactive graphs using Recharts library

### 💾 Knowledge Base Explorer
- Browse different types of storage:
  - Semantic Memory (thoughts and associations)
  - Episodic Memory (sequential experiences)
  - Procedural Knowledge (learned patterns)
  - Context State (session information)
- View storage architecture details

### ⚡ Entropy Monitor
- Real-time entropy quality tracking
- CSPRNG sample visualization
- Quality history charts
- Automatic refresh every 5 seconds

### 🛡️ Safety & Spirit Model
- Validate content against safety policies
- View safety scores (0.0 - 1.0)
- Identify flagged content and sandbox requirements
- Understand content filtering features

### ⚙️ Settings & Configuration
- Configure backend API URL
- Adjust auto-refresh settings
- Manage data retention limits
- View system information

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **UI Library**: React 18
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Charts**: Recharts
- **Icons**: Lucide React
- **HTTP Client**: Axios

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- SpaceOS Core backend running (see [space_os_core](https://github.com/xlab2016/space_os_core))

### Installation

1. Clone the repository:
```bash
git clone https://github.com/xlab2016/space_os_core_frontend.git
cd space_os_core_frontend
```

2. Install dependencies:
```bash
npm install
```

3. Configure the backend API URL:
```bash
cp .env.example .env.local
# Edit .env.local and set NEXT_PUBLIC_SPACEOS_API_URL
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

### Building for Production

```bash
npm run build
npm start
```

## Project Structure

```
├── app/                      # Next.js app directory
│   ├── dashboard/           # Dashboard pages
│   │   ├── consciousness/   # Consciousness flow page
│   │   ├── processes/       # Perception processes page
│   │   ├── knowledge/       # Knowledge base page
│   │   ├── entropy/         # Entropy monitor page
│   │   ├── safety/          # Safety validation page
│   │   └── settings/        # Settings page
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Home page with splash screen
├── components/              # React components
│   ├── SplashScreen.tsx
│   ├── DashboardLayout.tsx
│   ├── ConsciousnessAxisVisualization.tsx
│   ├── StateChart.tsx
│   └── PerceptionProcessCard.tsx
├── lib/                     # Utility libraries
│   └── api-client.ts        # SpaceOS API client
├── types/                   # TypeScript type definitions
│   └── spaceos.ts
└── public/                  # Static assets
```

## API Integration

The frontend integrates with the SpaceOS Core backend via REST API:

### Key Endpoints Used

- `POST /api/spacecore/percepts` - Process perceptions
- `GET /api/spacecore/state/{sessionId}` - Get I-point state
- `GET /api/spacecore/context/{sessionId}` - Get context state
- `POST /api/spacecore/flow/start/{sessionId}` - Start consciousness flow
- `POST /api/spacecore/flow/stop/{sessionId}` - Stop consciousness flow
- `GET /api/spacecore/entropy/sample` - Get entropy sample
- `GET /api/spacecore/entropy/quality` - Get entropy quality
- `POST /api/spacecore/safety/validate` - Validate content
- `GET /api/spacecore/info` - Get system info
- `GET /health` - Health check

### API Client

The `SpaceOSApiClient` class in `lib/api-client.ts` provides a typed interface for all backend interactions:

```typescript
import { getApiClient } from '@/lib/api-client';

const apiClient = getApiClient();
const result = await apiClient.processPercept(percept, context);
```

## Features Overview

### Dashboard Overview
- System status monitoring
- Active session tracking
- Quick action cards
- System architecture visualization

### Consciousness Flow
- Real-time I-point position tracking
- Visual consciousness axis with three regions
- Movement history charts
- Flow control (start/stop)

### Perception Processes
- Interactive percept submission form
- Processing result cards with detailed metrics
- State timeline visualization
- Deterministic key tracking

### Knowledge Base
- Storage category overview
- Context state details
- Architecture information
- Search functionality (UI ready)

### Entropy Monitor
- Real-time quality metrics
- Sample distribution charts
- Quality history tracking
- CSPRNG information

### Safety & Spirit
- Content validation interface
- Safety score visualization
- Flag identification
- Policy information

## Development

### Code Style

- Use TypeScript for type safety
- Follow React hooks best practices
- Use Tailwind CSS for styling
- Implement responsive design
- Add animations with Framer Motion

### Environment Variables

Create a `.env.local` file:

```bash
NEXT_PUBLIC_SPACEOS_API_URL=https://localhost:5001
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

[To be determined]

## Related Projects

- [SpaceOS Core](https://github.com/xlab2016/space_os_core) - The consciousness processing backend

## Screenshots

(Screenshots will be added once the application is running)