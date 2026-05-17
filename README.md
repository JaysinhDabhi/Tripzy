# Tripzy — Plan Your Trip Smarter

A **frontend-only** React JS web app that simulates an AI-based trip planner. No backend, database, or external APIs. All behavior uses static dummy data and React state.

## Run locally

```bash
cd tripzy
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Build for production

```bash
npm run build
npm run preview
```

## Features

- **Landing / Hero**: Headline, search input, Start Planning
- **Destination suggestions**: Keyword-based autocomplete from a static list (Goa, Manali, Jaipur, Kerala, etc.)
- **Trip preferences**: Destination, budget, days, travelers, travel mode (Own Vehicle / Bus / Train / Flight), filters (Budget Friendly / Best Rated Hotel)
- **Find Trip Plan**: Picks a dummy hotel by rules, computes hotel + food + transport, shows a summary
- **Copy Summary**: Copies a formatted text version to the clipboard

## Tech stack

- React 18 (functional components, hooks)
- Vite
- Tailwind CSS

## Project structure

```
src/
  components/   Navbar, HeroSection, LocationAutocomplete, TripPreferenceForm, SummaryCard, HowItWorks, About, Footer
  data/         dummyData.js (destinations, hotels, travel costs)
  App.jsx, main.jsx, index.css
```
