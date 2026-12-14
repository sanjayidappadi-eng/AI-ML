# PhysioVerse AI

**A Virtual Human. Real Engineering.**

> **Educational Simulation Notice:** Educational simulation only. Not intended for clinical diagnosis, treatment, or medical device control. All physiological readings, waveforms, and AI insights are synthetic demonstrations.

## Overview

PhysioVerse AI is an interactive biomedical engineering simulation platform built with React, TypeScript, Vite, Tailwind CSS, Three.js / React Three Fiber, Framer Motion, Recharts, and Zustand. It couples an interactive 3D Human Digital Twin with 14 virtual medical devices, 6 real-time synthetic waveform channels, an embedded systems pipeline visualizer, educational emergency scenarios, a mock explainable AI interface, and PDF/CSV/JSON/PNG reporting.

## Implemented Laboratory Modules (25 Screens)

1. **Animated Startup Screen** — Particle silhouette assembly, vertical scanner, animated branding, and session-scoped intro skip.
2. **Welcome & Introduction** — Architecture overview and guided tour launch.
3. **Login & Registration** — Local demonstration authentication, registration, guest access, and profile management.
4. **Main Command Center** — Three-column lab dashboard (Virtual Patient & Equipment / 3D Human Digital Twin / Physiological Intelligence).
5. **Virtual Patient Creator** — Custom twin baseline configurator with condition presets.
6. **Patient Profile Manager** — Search, activate, clone, and delete persisted digital twins.
7. **Interactive 3D Anatomy Laboratory** — Full-body procedural 3D twin with custom GLSL Fresnel/scanline shaders, organ isolation, layer toggles, skin opacity slider, exploded view, heatmap/wireframe/realistic/holographic modes, blood/neural particles, and SVG 2D WebGL fallback.
8. **Cardiovascular Simulation Laboratory** — Hemodynamic charts, ECG/ABP traces, pacemaker & infusion coupling.
9. **Respiratory Simulation Laboratory** — Alveolar SpO2, tidal volume, EtCO2, and ventilator coupling.
10. **Neurological Simulation Laboratory** — EEG trace and synthetic Delta/Theta/Alpha/Beta/Gamma band power.
11. **Renal Simulation Laboratory** — Simulated GFR and hemodialysis clearance comparison.
12. **Muscular Simulation Laboratory** — Synthetic EMG bursts and NMES recruitment index.
13. **Medical Equipment Library** — Filterable catalog of all 14 virtual medical devices.
14. **Equipment Control Center** — Dedicated virtual consoles with rotary knobs, sliders, power switches, fault injection, and reset for all 14 devices.
15. **Biomedical Waveform Laboratory** — 6-channel continuous oscilloscope (ECG, PPG, ABP, Resp, EEG, EMG) with sweep speed, zoom, pause, and hover readouts.
16. **Embedded Architecture Laboratory** — Interactive `Sensor → Signal Conditioning → ADC → Microcontroller → Firmware → Actuator → Physiological Response` data packet visualizer.
17. **Equipment-Organ Interaction Visualizer** — Animated coupling loops and baseline vs. current comparisons.
18. **Multi-Equipment Interaction Laboratory** — Simultaneous multi-device coupling matrix.
19. **AI Intelligence Center** — Neural topology, explainable feature attribution, anomaly markers, and holographic orb chat (explicitly labeled mock demonstration).
20. **Virtual Emergency Laboratory** — Six educational physiological & hardware fault scenarios.
21. **Scenario Comparison Laboratory** — Multi-organ radar and delta table.
22. **Simulation History** — Save, inspect, restore, and delete snapshots.
23. **Reports & Export Center** — Branded preview with PDF (`jspdf`), CSV, JSON, Print, and PNG viewport export.
24. **Notifications & Activity Center** — Filterable event stream and unread tracking.
25. **Application Settings** — Graphics quality (`low` / `medium` / `high` / `ultra`), reduced motion, optional audio cues, FPS overlay, WebGL fallback test mode, and localStorage reset.

## Directory Structure

```text
src/
├── components/
│   ├── anatomy/        # 3D Human Digital Twin, GLSL shaders, SVG fallback
│   ├── effects/        # Ambient aurora/particles & ErrorBoundary
│   ├── equipment/      # Equipment cards
│   ├── layout/         # Collapsible glass sidebar & top laboratory bar
│   ├── modals/         # Ctrl+K command palette & onboarding tour
│   ├── telemetry/      # Sparkline vital cards
│   ├── ui/             # GlassCard, AnimatedCounter, RotaryKnob, ConfirmDialog
│   └── waveforms/      # Real-time 6-channel synthetic oscilloscope canvas
├── data/               # Page registry, organ metadata, 14 devices, scenarios, presets
├── engine/             # Deterministic demonstration physiology & waveform solver
├── pages/              # All 25 lazy-loaded laboratory screens + 404 page
├── services/           # FastAPI-ready API client, WebSocket client & mock services
├── store/              # Zustand state with localStorage persistence
├── types/              # TypeScript domain and API contracts
└── utils/              # PDF/CSV/JSON/PNG exporters & Web Audio cues
```

## Installation & Running

```bash
npm install
npm run dev
```

### Build & Checks

```bash
npm run build
npm run lint
npm run test
```

## Backend Integration Readiness

Copy `.env.example` to `.env` and configure:
- `VITE_API_BASE_URL` (default `http://localhost:8000/api`)
- `VITE_WS_URL` (default `ws://localhost:8000/ws/simulation`)
- `VITE_USE_MOCK_DATA` (`true` for standalone frontend demonstration mode)

Prepared contracts in `src/types/api.ts` and `src/services/apiClient.ts` map to `/api/auth`, `/api/patients`, `/api/equipment`, `/api/simulation`, `/api/physiology`, `/api/waveforms`, `/api/ai-analysis`, `/api/scenarios`, `/api/reports`, and `/api/history`.
