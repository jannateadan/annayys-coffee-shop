# Annayy's Coffee Shop — Demo Frontend

Overview
- A responsive, accessible frontend demo for Annayy's Coffee Shop (menu, cart, reservations).
- Frontend-first: static JSON data, cart persisted in localStorage, reservation form simulated.
- Purpose: coursework/viva demo — highlights semantic HTML, CSS Grid/Flexbox, accessibility and progressive enhancement.

Features
- Menu listing with category filter + search.
- Item detail modal and add-to-cart.
- Cart persisted to localStorage with live total.
- Reservation form with basic validation.
- Mobile-first responsive layout and accessible markup.

Run locally
1. Clone or download files.
2. Start a simple static server (browsers block fetch from file://):
   - Python 3: `python -m http.server 8080`
   - Node: `npx serve .`
3. Open http://localhost:8080

Deploy
- Static site hosts: GitHub Pages, Netlify, Vercel.
- If adding a backend: recommended hosts — Render, Railway, Firebase.

Extending (next steps)
- Replace JSON with REST endpoints (menu/orders/reservations).
- Add authentication for staff/admin (Firebase Auth or JWT).
- Implement order flow & kitchen dashboard (WebSocket or polling).
- PWA support & service worker for offline menu.

Viva preparation
- See VIVA.md section in this repo (or below) for talking points, architecture, and sample answers.

License
- MIT (demo content)