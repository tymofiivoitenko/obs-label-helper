# OBS Helper

OBS Helper is a web-based comprehensive control panel and overlay management system designed to connect with Open Broadcaster Software (OBS). Built with React, Next.js, and TypeScript, it allows streamers to easily manage on-screen graphical elements (like a Host Name Bar) in real-time, leveraging an interactive web interface.

## Features

- **Interactive Control Panel:** A dedicated interface to customize and manage overlay elements directly from the browser.
- **Host Name Bar Overlay:** A dynamic, customizable component (`HostNameBar.tsx`) to display host names and additional text on stream.
- **Real-Time Synchronization:** Uses Server-Sent Events (SSE) via the `useOBSStream` hook to synchronize state across the control panel and the actual OBS browser source instantly.
- **Session Management:** Start and stop streaming overlay sessions seamlessly with the built-in Session Gate.
- **Settings Persistence:** State and settings are synchronized with an external server environment (`/api/obs/*` routes) and cached in the browser's `localStorage` for resilience.
- **1080p Optimized:** The application's wrapper component is scaled logically for standard 1920x1080 Full HD stream integration.

## Tech Stack

- **Framework:** Next.js / React
- **Language:** TypeScript
- **Styling:** CSS & utility classes (Tailwind CSS format)
- **Data Fetching & Subscriptions:** Standard Fetch API & EventSource (SSE)

## Project Structure

- `page.tsx` - The main application entry point combining the session gate, OBS overlay component, and control panel.
- `ControlPanel.tsx` - User interface handling overlay settings, texts inputs, preview features, and state changes.
- `HostNameBar.tsx` - The actual visual representation of the overlay bar appearing on the OBS stream.
- `useOBSStream.ts` - A custom React hook managing the SSE connection and maintaining real-time `OBSState`.
- `store.ts` - TypeScript interfaces/types defining settings structure (`OBSSettings`, `OBSState`).
- `obs.css` - Custom styling relevant for OBS components.

## Getting Started

1. Set up dependencies (e.g., `npm install`). 
2. Ensure you optionally have the backend API endpoints (`/api/obs/...`) running if they are hosted on a separate logic server.
3. Start the Next.js development server:
   ```bash
   npm run dev
   ```
4. Open the web interface in your browser to start the session, and add the same URL as a **Browser Source** in OBS Studio with a resolution of 1920x1080.
