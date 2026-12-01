# 🌊 RoamRadar — India's Coastal Intelligence Platform

**RoamRadar** is an advanced AI-powered coastal suitability radar and travel intelligence application designed for exploring India's 7,500+ km coastline. It synthesizes real-time ocean safety telemetry, live crowd density predictions, weather forecasts, water quality, budget estimates, and carbon footprint metrics into a unified 0–100 suitability index across 35+ coastal destinations and 191 coastal temples.

---

## 🧭 User Flowchart

```mermaid
flowchart TD
    Start(["Open RoamRadar (/)"]) --> Entry{"Choose Discovery Path"}

    Entry -->|"Search / Explore"| Explore["Interactive Map & Explorer (/explore, /map)"]
    Entry -->|"Sacred Coastlines"| Temples["Temple Radar - 191 Shrines (/temples)"]
    Entry -->|"Hidden Coves"| Gems["Discover & Hidden Gems (/discover, /hidden-gems)"]
    Entry -->|"Custom Weights"| WhatIf["What-If Scenario Simulator (/whatif)"]
    Entry -->|"Live Advisories"| Safety["Ocean Safety Radar (/safety)"]
    Entry -->|"Quick Q&A"| RoamAI["Floating RoamAI Assistant / Global Search"]

    Explore --> Detail["Destination Telemetry & 7-Dim Score (/destinations/$id)"]
    Temples --> TempleDetail["Temple Details & Spiritual Match (/temples/$templeId)"]
    Gems --> Detail
    WhatIf --> Detail
    RoamAI --> Detail

    Safety -->|"Urgent Hazard"| SOS["SOS Emergency Mode 1554 / 112 / 1363 / 108 (/emergency)"]
    Safety -->|"Safe Coast Selected"| Detail

    Detail --> Planner["AI Trip & Circuit Planner (/planner)"]
    TempleDetail --> Planner

    Planner -->|"4-Mode AI Optimizer"| Optimize{"Optimize Itinerary"}
    Optimize -->|"Budget / Transit"| Multimodal["Multimodal Cost Optimizer (/multimodal)"]
    Optimize -->|"Low Footprint"| Eco["EcoRoute & Carbon Tracker (/eco)"]
    Optimize -->|"Curated Packages"| Packages["Tour Packages & Booking (/packages, /booking/$packageId)"]

    Multimodal --> SaveTrip["Save to My Itineraries & Saved Places (/trips, /saved)"]
    Eco --> SaveTrip
    Packages --> SaveTrip
    Planner --> SaveTrip

    SaveTrip --> Passport["Coastal Passport, Quests & Rewards (/passport, /quests, /rewards)"]
```

---

## 📸 Screenshots

### Home Dashboard (`/`)
![RoamRadar Home Dashboard](docs/screenshots/home.png)

### Interactive Geospatial Map (`/explore`)
![RoamRadar Interactive Coastal Map](docs/screenshots/explore.png)

### AI Coastal & Temple Trip Planner (`/planner`)
![RoamRadar AI Trip Planner](docs/screenshots/planner.png)

### Ocean Safety Radar (`/safety`)
![RoamRadar Ocean Safety Radar](docs/screenshots/safety.png)

### Temple Radar (`/temples`)
![RoamRadar Temple Radar](docs/screenshots/temples.png)

---

## 🌟 Key Features

### 1. 🎯 7-Dimension Suitability Engine
Calculates dynamic suitability scores based on weighted linear modeling:
* **Ocean Safety** (25% default weight): Wave height, rip currents, lifeguard coverage.
* **Weather & Wind** (15%): Temperature, wind speeds, monsoon activity.
* **Crowd Density** (15%): Real-time footfall & hourly density curve forecasting.
* **Pollution & Water Quality** (10%): Sea surface cleanliness & comfort indices.
* **Eco Score** (15%): Certified sustainable stays & community benefit ratio.
* **Budget Score** (10%): Daily travel & accommodation affordability index.
* **Seasonality** (10%): Best month alignment.

### 2. 🗺️ Interactive Geospatial Map (`/explore`)
* Client-rendered **Leaflet** map with custom score pins, state filters, wave risk layers, and an interactive destination telemetry inspector.

### 3. 🤖 AI Itinerary Generator & 4-Mode Optimizer (`/planner`)
* Synthesizes custom day-by-day itineraries tailored to traveler type, interests, budget, and priorities.
* **One-Click AI Optimizations**:
  * 💰 **Lower Budget**: Swaps high-cost items for local shared options (~28% savings).
  * 🛡️ **Maximize Safety**: Shifts activities into lifeguard-patrolled hours.
  * 🌿 **Maximize Eco Impact**: Prefers low-footprint transit & community operators.
  * ⚡ **Minimize Travel Time**: Re-clusters activities in walkable coastal zones.
* Embedded **Recharts** carbon donut chart showing emissions breakdown.

### 4. 🎛️ "What-If" Scenario Simulator (`/whatif`)
* Adjust custom dimension weight sliders or select predefined traveler personas (*Safety First Family*, *Eco Backpacker*, *Budget Explorer*, *Solitude Seeker*) to see real-time destination rankings shift instantly.

### 5. 🌊 Ocean Safety Radar (`/safety`)
* Real-time marine wave risk advisories, wind speed forecasts, safest swimming beach index, and fast access to emergency rescue resources.

### 6. 🌿 EcoRoute & Carbon Tracker (`/eco`)
* Certified eco-friendly coastal hotels & guides directory, interactive carbon transport emissions calculator, and sustainability guidelines.

### 7. 💎 Curated Coastal Gem Explorer (`/discover`)
* Filter secret beaches, family-friendly shores, surfing spots, and hidden coves across 8 coastal states.

### 8. 🏆 Coastal Passport & Gamification (`/passport`)
* Stamp visited coastal states, earn Eco-Points (1,240+ default), level up explorer tier status, and unlock achievement badges.

### 9. 🤖 Floating RoamAI Assistant Widget
* Persistent floating chat widget on all routes providing instant answers for questions like *"Safest beach right now?"*, *"Quiet beach under ₹15,000"*, or *"Why is Goa crowded today?"*.

### 10. 🚨 SOS Coastal Emergency Mode (`/emergency`)
* High-contrast 1-tap call buttons for Indian Coast Guard (**1554**), National Emergency (**112**), Tourist Police (**1363**), Marine Ambulance (**108**), and rip current survival guidelines.

---

## 🛠️ Technology Stack

* **Framework**: [TanStack Start](https://tanstack.com/router/latest) with file-based routing
* **Language**: TypeScript & React 19
* **Styling**: Tailwind CSS v4 + Vanilla CSS custom variables (`oklch` ocean tokens, glassmorphism utilities)
* **Visualization**: [Recharts](https://recharts.org/) (Radar, Donut, Bar, Line charts)
* **Mapping**: [Leaflet](https://leafletjs.com/) & [React-Leaflet](https://react-leaflet.js.org/)
* **Icons**: [Lucide React](https://lucide.dev/)
* **Notifications**: [Sonner](https://sonner.emilkowal.ski/)

---

## 🚀 Getting Started

### Prerequisites
* Node.js (v18+) & npm

### Installation & Local Setup

```bash
# Clone the repository
git clone https://github.com/chiragg136/RoamRadar.git
cd RoamRadar

# Install dependencies
npm install

# Run the development server
npm run dev
```

Open [http://localhost:8080](http://localhost:8080) in your browser.

---

## 🔌 API & Integration Architecture

The application is built with a clean service-oriented architecture (`src/services/`) designed for seamless replacement of mock datasets with live production APIs:

| Mock Service (`src/services/`) | Target Live API Integration |
| --- | --- |
| `oceanSafetyService.ts` | **INCOIS** (Indian National Centre for Ocean Information Services) Ocean State Forecast API / Wave Watch III |
| `weatherService.ts` | **OpenWeatherMap** Marine Weather API / IMD (India Meteorological Dept) |
| `crowdService.ts` | Telecom mobility / Google Places Popular Times API / Local camera AI footfall counters |
| `mapsService.ts` | **Google Maps Platform** Geolocation & Distance Matrix API |
| `aiService.ts` | **OpenAI GPT-4o / Google Gemini 1.5 Pro** LLM endpoint for dynamic natural language travel reasoning |
| `destinationService.ts` | **Supabase** / PostgreSQL backend database |

---

## 📄 License & Academic Note

Developed as a B.Tech CSE-AIML academic prototype demonstrating multi-criteria coastal decision modeling and interactive spatial visualization.
